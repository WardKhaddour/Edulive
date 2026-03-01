import { ID } from '@/common/types/id.type'
import { useCallback, useEffect, useState } from 'react'
import { socketEvents, socketListeners } from '../constants'
import { socket } from '../socket'

type RoomUser = {
  email: string
  avatar: string[]
  id: ID
  socketId: string
}

type Message = { from: RoomUser; message: string; timestamp: Date }

type Room = {
  id: string
  creator: RoomUser
  participants: RoomUser[]
  messages: Message[]
}

export const useChatConnection = (
  roomId: string,
  peerConnections: Record<string, RTCPeerConnection>,
  createPeerConnection: (peerId: string) => RTCPeerConnection,
  join: boolean = true,
) => {
  const [room, setRoom] = useState<Room>()

  const handleConnection = useCallback(() => {
    if (join) {
      socket.emit(socketEvents.JOIN_ROOM, roomId)
    }
  }, [roomId, join])

  const handleNewPeer = useCallback(
    async ({ peerId, room }: { peerId: string; room: Room }) => {
      setRoom(room)
      if (!peerConnections[peerId]) {
        createPeerConnection(peerId)

        const connection = createPeerConnection(peerId)
        const offer = await connection.createOffer()
        await connection.setLocalDescription(offer)

        socket.emit(socketEvents.SEND_OFFER, {
          offer,
          roomId,
          targetSocketId: peerId,
        })
      }
    },
    [peerConnections, roomId, createPeerConnection],
  )

  const handleReceiveOffer = useCallback(
    async ({
      offer,
      from,
    }: {
      offer: RTCSessionDescriptionInit
      from: string
    }) => {
      if (!peerConnections[from]) createPeerConnection(from)
      const connection = peerConnections[from]
      await connection.setRemoteDescription(offer)
      const answer = await connection.createAnswer()
      await connection.setLocalDescription(answer)

      socket.emit(socketEvents.SEND_ANSWER, {
        answer,
        roomId,
        targetSocketId: from,
      })
    },
    [peerConnections, roomId, createPeerConnection],
  )

  const handleReceiveAnswer = useCallback(
    ({ answer, from }: { answer: RTCSessionDescriptionInit; from: string }) => {
      const connection = peerConnections[from]
      connection.setRemoteDescription(answer)
    },
    [peerConnections],
  )

  const handleReceiveCandidate = useCallback(
    async ({
      candidate,
      from,
    }: {
      candidate: RTCIceCandidate
      from: string
    }) => {
      const connection = peerConnections[from]
      if (connection) {
        await connection.addIceCandidate(candidate)
      }
    },
    [peerConnections],
  )

  useEffect(() => {
    socket.connect()
    socket.on(socketListeners.NEW_PEER, handleNewPeer)
    socket.on(socketListeners.RECEIVE_OFFER, handleReceiveOffer)
    socket.on(socketListeners.RECEIVE_ANSWER, handleReceiveAnswer)
    socket.on(socketListeners.RECEIVE_CANDIDATE, handleReceiveCandidate)
    socket.on(socketListeners.CONNECT, handleConnection)

    return () => {
      socket.off(socketListeners.NEW_PEER, handleNewPeer)
      socket.off(socketListeners.RECEIVE_OFFER, handleReceiveOffer)
      socket.off(socketListeners.RECEIVE_ANSWER, handleReceiveAnswer)
      socket.off(socketListeners.RECEIVE_CANDIDATE, handleReceiveCandidate)
      socket.off(socketListeners.CONNECT, handleConnection)
    }
  }, [
    roomId,
    handleConnection,
    handleNewPeer,
    handleReceiveOffer,
    handleReceiveAnswer,
    handleReceiveCandidate,
  ])
  return { room }
}
