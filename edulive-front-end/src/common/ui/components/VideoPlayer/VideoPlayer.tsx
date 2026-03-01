import { MutableRefObject, useEffect, useRef } from 'react'
import ReactPlayer from 'react-player'
import { SourceProps } from 'react-player/base'
import { Spinner } from '../Spinner/Spinner'
import { Controls } from './Controls'
import { Range } from './Range'
import { usePlayer } from './store/reducer'

type Props = {
  src?: string | string[] | SourceProps[] | MediaStream
  className?: string
  onEnd?: () => void
  width?: string
  height?: string
  aspectRatio?: string
}
export const VideoPlayer: React.FC<Props> = ({
  src,
  className = '',
  onEnd,
  width = '100%',
  height = '100%',
  aspectRatio,
}) => {
  const {
    state,
    setDurationSeconds,
    setFullscreen,
    setLoadedSeconds,
    setMuted,
    setPlaybackRate,
    setPlayedSeconds,
    setPlaying,
    setVolume,
  } = usePlayer()
  const playerRef = useRef() as MutableRefObject<ReactPlayer>
  const containerRef = useRef<HTMLDivElement>(null)

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
    } else {
      setFullscreen(false)
      document.exitFullscreen()
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [setFullscreen])

  return (
    <div
      ref={containerRef}
      className={`group relative ${className}`}
      onClick={() => setPlaying(!state.playing)}
    >
      <div
        className='absolute left-0 top-0 z-10 h-full w-1/2 bg-transparent'
        onDoubleClick={() => {
          const seconds = state.playedSeconds - 10
          const duration = seconds > 0 ? seconds : 0
          playerRef.current.seekTo(duration, 'seconds')
        }}
      ></div>
      <div
        className='absolute right-0 top-0 z-10 h-full w-1/2 bg-transparent'
        onDoubleClick={() => {
          const seconds = state.playedSeconds + 10
          const duration =
            seconds > state.durationSeconds ? state.durationSeconds : seconds
          playerRef.current.seekTo(duration, 'seconds')
        }}
      ></div>
      <ReactPlayer
        ref={playerRef}
        controls={false}
        playing={state.playing}
        muted={state.muted}
        volume={state.volume}
        playbackRate={state.playbackRate}
        onEnded={onEnd}
        fallback={<Spinner size='md' />}
        url={src}
        onProgress={({ playedSeconds, loadedSeconds }) => {
          setPlayedSeconds(playedSeconds)
          setLoadedSeconds(loadedSeconds)
        }}
        onSeek={setPlayedSeconds}
        onDuration={setDurationSeconds}
        width={state.isFullscreen ? '100%' : width}
        height={state.isFullscreen ? '100%' : height}
        style={
          aspectRatio
            ? {
                aspectRatio,
              }
            : {}
        }
      />
      <Range
        className='absolute bottom-0 h-px rounded-none group-hover:hidden'
        value={state.playedSeconds}
        max={state.durationSeconds}
        loaded={state.loadedSeconds}
      />
      <Controls
        onClick={e => e.stopPropagation()}
        className={`bg-red z-20 opacity-0 transition-opacity duration-200 ${state.isFullscreen ? 'opacity-0 hover:opacity-100' : 'group-hover:opacity-100'}`}
        playerRef={playerRef}
        playing={state.playing}
        setPlaying={setPlaying}
        muted={state.muted}
        setMuted={setMuted}
        volume={state.volume}
        setVolume={setVolume}
        playbackRate={state.playbackRate}
        setPlaybackRate={setPlaybackRate}
        playedSeconds={state.playedSeconds}
        loadedSeconds={state.loadedSeconds}
        duration={state.durationSeconds}
        handleFullscreen={handleFullscreen}
        isFullscreen={state.isFullscreen}
      />
    </div>
  )
}
