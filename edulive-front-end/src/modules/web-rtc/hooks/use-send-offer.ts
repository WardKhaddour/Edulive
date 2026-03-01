import { useCallback } from 'react'
import { socketEvents } from '../constants'
import { socket } from '../socket'

export const useSendOffer = (
  roomId: string,
  peerConnection: RTCPeerConnection,
) => {
  const sendOffer = useCallback(async () => {
    const offer = await peerConnection.createOffer()
    await peerConnection.setLocalDescription(offer)

    socket.emit(socketEvents.SEND_OFFER, {
      roomId,
      offer,
    })
  }, [roomId, peerConnection])

  return { sendOffer }
}
