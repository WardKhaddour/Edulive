import {
  ExitIcon,
  MicIcon,
  MicOffIcon,
  ShareScreenIcon,
  VideoCamIcon,
  VideoCamOffIcon,
} from '@/assets/icons'
import { ID } from '@/common/types/id.type'
import { useEffect, useRef } from 'react'
import { Avatar } from '../Avatar/Avatar'

type Props = {
  stream: MediaStream | null
  muted?: boolean
  autoPlay?: boolean
  isSharingScreen?: boolean
  className?: string
  videoEnabled?: boolean
  audioEnabled?: boolean
  onShareScreen?: () => void
  onToggleVideo?: () => void
  onToggleAudio?: () => void
  onLeave?: () => void
  user?: { email: string; avatar: string[]; id: ID; socketId: string }
}

export const VideoFeed: React.FC<Props> = ({
  stream,
  muted = false,
  autoPlay = false,
  className = '',
  videoEnabled,
  audioEnabled,
  onShareScreen,
  onToggleVideo,
  onToggleAudio,
  onLeave,
  user,
}) => {
  const ref = useRef<HTMLVideoElement>(null)
  const showActions = Boolean(onShareScreen && onToggleAudio && onToggleVideo)
  useEffect(() => {
    if (ref.current) {
      ref.current.srcObject = stream
      ref.current.muted = muted
    }
  }, [stream, muted])

  return (
    <div className={`group relative ${className}`}>
      {user && (
        <div className='lg absolute left-0 top-0 z-10 hidden w-full items-center justify-center gap-2 rounded bg-primary py-2 group-hover:flex'>
          <Avatar src={user?.avatar?.[0]} size='small' />
          {user?.email}
        </div>
      )}
      <video
        ref={ref}
        muted={muted}
        autoPlay={autoPlay}
        className='h-full w-full rounded-lg border border-gray-300 object-cover'
      ></video>
      {showActions && (
        <div
          className='absolute bottom-4 left-1/2 flex -translate-x-1/2 transform space-x-4 rounded-lg bg-black bg-opacity-50 p-2'
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={e => {
              e.preventDefault()
              onShareScreen?.()
            }}
            className='rounded bg-primary px-2 py-1 text-white hover:bg-darkGrey1'
          >
            <ShareScreenIcon className='block h-5 w-5' />
          </button>
          <button
            onClick={e => {
              e.preventDefault()
              onToggleVideo?.()
            }}
            className='rounded bg-purple px-2 py-1 text-white hover:bg-darkPurple'
          >
            {videoEnabled ? (
              <VideoCamIcon className='block h-5 w-5' />
            ) : (
              <VideoCamOffIcon className='block h-5 w-5' />
            )}
          </button>
          <button
            onClick={e => {
              e.preventDefault()
              onToggleAudio?.()
            }}
            className='rounded bg-lightGrey px-2 py-1 text-white hover:bg-lighterGrey1'
          >
            {audioEnabled ? (
              <MicIcon className='block h-5 w-5 fill-primary' />
            ) : (
              <MicOffIcon className='block h-5 w-5 fill-primary' />
            )}
          </button>
          <button
            onClick={e => {
              e.preventDefault()
              onLeave?.()
            }}
            className='rounded bg-red-500 px-2 py-1 text-white hover:bg-red-600'
          >
            <ExitIcon className='block h-5 w-5' />
          </button>
        </div>
      )}
    </div>
  )
}
