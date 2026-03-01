import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'

interface UserInfo {
  socketId: string
  email: string
  avatar: string[]
}

interface Room {
  creator: ID
  members: Map<string, UserInfo> // Keyed by user ID
}

@Injectable()
export class RoomManagerService {
  private rooms: Map<string, Room> = new Map() // Keyed by room ID

  constructor(private readonly userRepository: UserRepository) {}

  async createRoom(
    roomId: string,
    userId: ID,
    socketId: string,
  ): Promise<boolean> {
    const user = await this.userRepository.findById(userId)
    if (!user || !user.isTeacher) {
      return false
    }

    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, {
        creator: userId,
        members: new Map([
          [userId, { socketId, email: user.email, avatar: user.avatar }],
        ]),
      })
    } else {
      return false // Room already exists
    }

    return true
  }

  async addUserToRoom(
    roomId: string,
    userId: ID,
    socketId: string,
  ): Promise<boolean> {
    const room = this.rooms.get(roomId)
    if (room) {
      const user = await this.userRepository.findById(userId)
      if (user) {
        room.members.set(userId, {
          socketId,
          email: user.email,
          avatar: user.avatar,
        })
        return true
      }
    }
    return false
  }

  removeUserFromRoom(roomId: string, userId: ID): boolean {
    const room = this.rooms.get(roomId)
    if (room) {
      room.members.delete(userId)
      if (room.members.size === 0) {
        this.rooms.delete(roomId) // Clean up if the room is empty
      }
      return true
    }
    return false
  }

  getRoomsBySocket(socketId: string): string[] {
    const userRooms: string[] = []
    for (const [roomId, room] of this.rooms.entries()) {
      for (const userInfo of room.members.values()) {
        if (userInfo.socketId === socketId) {
          userRooms.push(roomId)
          break
        }
      }
    }
    return userRooms
  }

  removeRoom(roomId: string): boolean {
    return this.rooms.delete(roomId)
  }

  getRoomCreator(roomId: string): ID | undefined {
    return this.rooms.get(roomId)?.creator
  }

  getRoomMembers(roomId: string): UserInfo[] {
    return Array.from(this.rooms.get(roomId)?.members.values() || [])
  }

  getUserInfo(roomId: string, userId: ID): UserInfo | undefined {
    return this.rooms.get(roomId)?.members.get(userId)
  }
}
