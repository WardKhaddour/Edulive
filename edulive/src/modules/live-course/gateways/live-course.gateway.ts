import { UseGuards } from '@nestjs/common'
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'
import { ID } from 'src/core/types/id'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { EnrollmentRepository } from 'src/modules/enrollment/domain/repositories/enrollment.repository.abstract'
import { LiveLessonRepository } from 'src/modules/live-lesson/domain/repositories/live-lesson.repository.abstract'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { socketEvents } from '../constants/socket-events'
import { SocketCurrentUser } from '../decorators/socket-current-user.decorator'
import { WsGuard } from '../guards/ws.guard'

interface RoomUser {
  email: string
  avatar: string[]
  id: ID
  socketId: string
}

interface Room {
  id: string
  creator: RoomUser
  participants: RoomUser[]
}

@WebSocketGateway()
export class LiveCourseGateway implements OnGatewayDisconnect {
  private rooms: Map<string, Room> = new Map()
  private roomSize = 10
  constructor(
    private readonly userRepository: UserRepository,
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly courseRepository: CourseRepository,
    private readonly liveLessonRepository: LiveLessonRepository,
  ) {}

  @WebSocketServer()
  server: Server

  handleDisconnect(socket: Socket) {
    this.rooms.forEach(room => {
      if (room.creator.socketId === socket.id) {
        this.server.to(room.id).emit(socketEvents.ROOM_CLOSED, room.id)
      }

      room.participants.forEach(participant => {
        this.server.to(room.id).emit(socketEvents.PEER_DISCONNECTED, socket.id)
        participant.socketId !== socket.id
      })
    })
  }

  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.CREATE_ROOM)
  async createRoom(
    @ConnectedSocket() socket: Socket,
    @MessageBody() { roomId }: { roomId: string },
    @SocketCurrentUser() userId: ID,
  ) {
    const user = await this.userRepository.findById(userId)
    if (!user || !user.isTeacher) {
      return socket.emit(socketEvents.UNAUTHORIZED)
    }

    this.rooms.set(roomId, {
      creator: {
        socketId: socket.id,
        id: user.id,
        email: user.email,
        avatar: user.avatar,
      },
      id: roomId,
      participants: [],
    })
    socket.join(roomId)
    socket.to(roomId).emit(socketEvents.NEW_PEER, {
      peerId: socket.id,
      room: this.rooms.get(roomId),
    })
    socket.emit(socketEvents.ROOM_CREATED, roomId)
  }
  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.JOIN_ROOM)
  async joinRoom(
    @MessageBody() roomId: string,
    @ConnectedSocket() socket: Socket,
    @SocketCurrentUser() userId: ID,
  ) {
    const isEnrolled = await this.validateEnrollment(socket, userId, roomId)
    if (!isEnrolled) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }
    const user = await this.userRepository.findById(userId)
    if (!user) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }

    if (!this.rooms.get(roomId)) {
      return socket.emit(socketEvents.INVALID_COURSE)
    }
    if ((this.rooms.get(roomId)?.participants?.length || 0) >= this.roomSize) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }
    socket.join(roomId)
    this.rooms.get(roomId)?.participants.push({
      socketId: socket.id,
      avatar: user.avatar,
      email: user.email,
      id: user.id,
    })
    this.server.to(roomId).emit(socketEvents.NEW_PEER, {
      peerId: socket.id,
      room: this.rooms.get(roomId),
    })
  }
  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.SEND_OFFER)
  async sendConnectionOffer(
    @MessageBody()
    {
      offer,
      roomId,
      targetSocketId,
    }: {
      offer: RTCSessionDescriptionInit
      roomId: string
      targetSocketId: string
    },
    @ConnectedSocket() socket: Socket,
    @SocketCurrentUser() userId: ID,
  ) {
    const isEnrolled = await this.validateEnrollment(socket, userId, roomId)
    if (!isEnrolled) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }

    this.server.to(targetSocketId).emit(socketEvents.RECEIVE_OFFER, {
      offer,
      roomId,
      from: socket.id,
    })
  }

  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.SEND_ANSWER)
  async sendAnswer(
    @MessageBody()
    {
      answer,
      roomId,
      targetSocketId,
    }: {
      answer: RTCSessionDescriptionInit
      roomId: string
      targetSocketId: string
    },
    @ConnectedSocket() socket: Socket,
    @SocketCurrentUser() userId: ID,
  ) {
    const isEnrolled = await this.validateEnrollment(socket, userId, roomId)
    if (!isEnrolled) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }

    this.server.to(targetSocketId).emit(socketEvents.RECEIVE_ANSWER, {
      answer,
      roomId,
      from: socket.id,
    })
  }

  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.SEND_CANDIDATE)
  async sendCandidate(
    @MessageBody()
    {
      candidate,
      roomId,
      targetSocketId,
    }: { candidate: RTCIceCandidate; roomId: string; targetSocketId: string },
    @ConnectedSocket() socket: Socket,
    @SocketCurrentUser() userId: ID,
  ) {
    const isEnrolled = await this.validateEnrollment(socket, userId, roomId)
    if (!isEnrolled) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return
    }

    this.server.to(targetSocketId).emit(socketEvents.RECEIVE_CANDIDATE, {
      candidate,
      roomId,
      from: socket.id,
    })
  }

  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.REQUEST_SHARE_SCREEN)
  async requestScreenShare(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    { roomId, email }: { roomId: string; email: string },
  ) {
    const room = this.rooms.get(roomId)

    if (room?.creator.socketId) {
      this.server
        .to(room.creator.socketId)
        .emit(socketEvents.REQUEST_SHARE_SCREEN, {
          email,
          socketId: socket.id,
        })
    }
  }

  @UseGuards(WsGuard)
  @SubscribeMessage(socketEvents.APPROVE_SHARE_SCREEN)
  async approveScreenShare(
    @ConnectedSocket() socket: Socket,
    @MessageBody()
    { roomId, targetSocketId }: { roomId: string; targetSocketId: string },
  ) {
    const room = this.rooms.get(roomId)
    if (room?.creator.socketId === socket.id) {
      this.server.to(targetSocketId).emit(socketEvents.START_SHARE_SCREEN)
    }
  }

  private async validateEnrollment(
    socket: Socket,
    userId: ID,
    lessonId: ID,
  ): Promise<boolean> {
    const room = this.rooms.get(lessonId)
    if (!room) {
      return false
    }
    const liveLesson = await this.liveLessonRepository.findById(lessonId)

    const course = await this.courseRepository.find({
      liveCourseDetails: { id: liveLesson?.liveCourse?.id },
    })

    if (!course) {
      socket.emit(socketEvents.INVALID_COURSE)
      return false
    }
    const enrollment = await this.enrollmentRepository.find({
      course: { id: course?.id },
      user: { id: userId },
    })

    if (!enrollment && course.authorId !== userId) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return false
    }

    if (course.type !== 'L') {
      socket.emit(socketEvents.INVALID_COURSE)
      return false
    }

    return true
  }
}
