import { Chat, VideoFeed } from '@/common/ui/components'
import {
  useChatConnection,
  useLocalStream,
  usePeerConnections,
} from '@/modules/web-rtc'
import { socketEvents, socketListeners } from '@/modules/web-rtc/constants'
import { socket } from '@/modules/web-rtc/socket'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Props = { roomId: string }

export const LessonRoom: React.FC<Props> = ({ roomId }) => {
  const navigate = useNavigate()
  const [expandedPeerId, setExpandedPeerId] = useState<string | undefined>(
    socket.id,
  )

  const {
    stream,
    isScreenSharing,
    videoEnabled,
    audioEnabled,
    toggleAudio,
    toggleVideo,
    toggleShareScreen,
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
    false,
  )
  const [messages, setMessages] = useState(room?.messages)

  useEffect(() => {
    if (stream) {
      replaceTrackInPeerConnections(stream)
    }
  }, [stream, replaceTrackInPeerConnections])

  useEffect(() => {
    socket.on(socketListeners.REQUEST_SHARE_SCREEN, data => {
      const res = confirm(`${data.email} wants to share screen`)
      if (res) {
        socket.emit(socketEvents.APPROVE_SHARE_SCREEN, {
          roomId,
          targetSocketId: data.socketId,
        })
      }
    })
    socket.on(socketListeners.UNAUTHORIZED, () => {
      alert('Unauthorized')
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
      socket.off(socketListeners.UNAUTHORIZED)
      socket.off(socketListeners.REQUEST_SHARE_SCREEN)
      socket.off(socketListeners.NEW_MESSAGE)
    }
  }, [roomId])

  const getUserData = (socketId: string | undefined) => {
    if (room?.creator.socketId === socketId) {
      return room?.creator
    }
    return room?.participants.find(user => user.socketId === socketId)
  }

  const handleVideoClick = (peerId: string | undefined) => {
    setExpandedPeerId(expandedPeerId === peerId ? undefined : peerId)
  }

  return (
    <div className='grid grid-cols-3 gap-4'>
      <Chat
        messages={messages}
        onSend={message => {
          socket.emit(socketEvents.SEND_MESSAGE, {message, roomId})
        }}
      />

      <div
        className={`${
          expandedPeerId === socket.id ? 'col-span-3 row-span-2' : 'col-span-1'
        }`}
        onClick={() => handleVideoClick(socket.id)}
      >
        <VideoFeed
          stream={stream}
          autoPlay
          muted
          user={getUserData(socket.id)}
          videoEnabled={videoEnabled}
          audioEnabled={audioEnabled}
          isSharingScreen={isScreenSharing}
          onShareScreen={toggleShareScreen}
          onToggleAudio={toggleAudio}
          onToggleVideo={toggleVideo}
          onLeave={() => {
            navigate(-1)
          }}
          className='h-full w-full cursor-pointer rounded-lg object-cover shadow-md'
        />
      </div>

      {Object.entries(guestStreams).map(([peerId, stream]) =>
        stream ? (
          <div
            key={peerId}
            className={`${
              expandedPeerId === peerId ? 'col-span-3 row-span-2' : 'col-span-1'
            }`}
            onClick={() => handleVideoClick(peerId)}
          >
            <VideoFeed
              user={getUserData(peerId)}
              stream={stream}
              autoPlay
              className='h-full w-full cursor-pointer rounded-lg object-cover shadow-md'
            />
          </div>
        ) : null,
      )}
    </div>
  )
}
