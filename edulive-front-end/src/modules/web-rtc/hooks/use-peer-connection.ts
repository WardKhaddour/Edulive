import { useCallback, useEffect, useMemo, useState } from 'react'
import { socketEvents, socketListeners } from '../constants'
import { socket } from '../socket'

const peerConnectionConfig = {
  iceServers: [{ urls: 'stun:stun2.1.google.com:19302' }],
}

export const usePeerConnections = (
  roomId: string,
  localStream: MediaStream | null,
) => {
  const [guestStreams, setGuestStreams] = useState<
    Record<string, MediaStream | null>
  >({})

  const peerConnections = useMemo(
    () => ({}) as Record<string, RTCPeerConnection>,
    [],
  )

  const createPeerConnection = useCallback(
    (peerId: string) => {
      const connection = new RTCPeerConnection(peerConnectionConfig)

      connection.addEventListener('icecandidate', ({ candidate }) => {
        socket.emit(socketEvents.SEND_CANDIDATE, {
          candidate,
          roomId,
          targetSocketId: peerId,
        })
      })

      connection.addEventListener('track', ({ streams }) => {
        setGuestStreams(prev => ({ ...prev, [peerId]: streams[0] }))
      })

      localStream?.getTracks().forEach(track => {
        connection.addTrack(track, localStream)
      })

      peerConnections[peerId] = connection

      return connection
    },
    [localStream, roomId, peerConnections],
  )
  const handlePeerDisconnected = useCallback(
    (peerId: string) => {
      if (peerConnections[peerId]) {
        peerConnections[peerId].close()
        delete peerConnections[peerId]
        setGuestStreams(prev => {
          const updatedStreams = { ...prev }
          delete updatedStreams[peerId]
          return updatedStreams
        })
      }
    },
    [peerConnections],
  )

  const replaceTrackInPeerConnections = useCallback(
    (stream: MediaStream) => {
      const newTrack = stream.getTracks().find(track => track.kind === 'video')

      if (newTrack) {
        Object.values(peerConnections).forEach(connection => {
          connection
            .getSenders()
            .find(s => s.track?.kind === 'video')
            ?.replaceTrack(newTrack)
        })
      }
    },
    [peerConnections],
  )

  useEffect(() => {
    socket.on(socketListeners.PEER_DISCONNECTED, handlePeerDisconnected)
  

    return () => {
      socket.off(socketListeners.PEER_DISCONNECTED, handlePeerDisconnected)
  
    }
  }, [handlePeerDisconnected])

  return {
    peerConnections,
    guestStreams,
    createPeerConnection,
    replaceTrackInPeerConnections,
  }
}
