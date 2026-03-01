import { useCallback } from 'react'
import { socketEvents } from '../constants'
import { socket } from '../socket'

export const useSendAnswer = (
  roomId: string,
  peerConnection: RTCPeerConnection,
) => {
  const handleConnectionOffer = useCallback(
    async ({ offer }: { offer: RTCSessionDescriptionInit }) => {
      await peerConnection.setRemoteDescription(offer)
      const answer = await peerConnection.createAnswer()
      await peerConnection.setLocalDescription(answer)

      socket.emit(socketEvents.ANSWER, { answer, roomId })
    },
    [roomId, peerConnection],
  )

  return {
    handleConnectionOffer,
  }
}
