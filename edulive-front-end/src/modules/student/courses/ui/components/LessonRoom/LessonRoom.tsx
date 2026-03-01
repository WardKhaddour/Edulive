import { Chat, VideoFeed } from '@/common/ui/components'
import { authService } from '@/modules/auth'
import {
  useChatConnection,
  useLocalStream,
  usePeerConnections,
} from '@/modules/web-rtc'
import { socketEvents, socketListeners } from '@/modules/web-rtc/constants'
import { socket } from '@/modules/web-rtc/socket'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Props = {
  roomId: string
}
export const LessonRoom: React.FC<Props> = ({ roomId }) => {
  const { user } = authService.userData()
  const navigate = useNavigate()
  const {
    stream,
    isScreenSharing,
    videoEnabled,
    audioEnabled,
    toggleShareScreen,
    toggleAudio,
    toggleVideo,
  } = useLocalStream()
  const {
    peerConnections,
    guestStreams,
    createPeerConnection,
    replaceTrackInPeerConnections,
  } = usePeerConnections(roomId, stream)
  const { room } = useChatConnection(
    roomId,
    peerConnections,
    createPeerConnection,
    true,
  )

  const [messages, setMessages] = useState(room?.messages)

  useEffect(() => {
    socket.on(socketListeners.START_SHARE_SCREEN, () => {
      toggleShareScreen()
    })
    socket.on(socketListeners.UNAUTHORIZED, () => {
      alert('Unauthorized')
    })
    socket.on(socketListeners.ROOM_CLOSED, closedRoomId => {
      alert(`Room Closed ${roomId} ${closedRoomId}`)
      if (roomId === closedRoomId) {
        navigate(-1)
      }
    })
    socket.on(socketListeners.NEW_MESSAGE, data => {
      setMessages(prevMessages => {
        if (prevMessages) {
          return [...prevMessages, data]
        }
        return [data]
      })
    })
    return () => {
      socket.off(socketListeners.NEW_MESSAGE)
      socket.off(socketListeners.START_SHARE_SCREEN)
      socket.off(socketListeners.UNAUTHORIZED)
      socket.off(socketListeners.ROOM_CLOSED)
    }
  }, [
    replaceTrackInPeerConnections,
    stream,
    toggleShareScreen,
    roomId,
    navigate,
  ])

  useEffect(() => {
    if (stream) {
      replaceTrackInPeerConnections(stream)
    }
  }, [stream, replaceTrackInPeerConnections])

  const getUserData = (socketId: string | undefined) => {
    if (room?.creator.socketId === socketId) {
      return room?.creator
    }
    return room?.participants.find(user => user.socketId === socketId)
  }

  return (
    <div className='grid h-full w-full flex-grow grid-cols-2 gap-2 bg-gray-100 p-4 sm:grid-cols-3 md:grid-cols-4'>
      <Chat
        messages={messages}
        onSend={message => {
          socket.emit(socketEvents.SEND_MESSAGE, { message, roomId })
        }}
      />
      <VideoFeed
        className='h-40 w-full rounded-lg object-cover shadow-md'
        stream={stream}
        muted
        autoPlay
        user={getUserData(socket.id)}
        videoEnabled={videoEnabled}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onToggleVideo={toggleVideo}
        onLeave={() => {
          navigate(-1)
        }}
        onShareScreen={() => {
          if (isScreenSharing) {
            return toggleShareScreen()
          }
          socket.emit(socketEvents.REQUEST_SHARE_SCREEN, {
            roomId,
            email: user?.email,
          })
        }}
      />
      {Object.entries(guestStreams).map(([peerId, stream]) =>
        stream ? (
          <VideoFeed
            user={getUserData(peerId)}
            key={peerId}
            className='h-40 w-full rounded-lg object-cover shadow-md'
            stream={stream}
            autoPlay
          />
        ) : null,
      )}
    </div>
  )
}
