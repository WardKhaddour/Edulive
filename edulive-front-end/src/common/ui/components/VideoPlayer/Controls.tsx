import { dateService } from '@/common/ioc/app.ioc'
import { MouseEventHandler, MutableRefObject } from 'react'
import ReactPlayer from 'react-player'
import { Select } from '../Select/Select'
import {
  ExitFullscreenIcon,
  FullscreenIcon,
  MuteIcon,
  PauseIcon,
  PlayIcon,
  UnmuteIcon,
} from './assets'
import { Range } from './Range'

type Props = {
  playing: boolean
  setPlaying: (value: boolean) => void
  muted: boolean
  setMuted: (value: boolean) => void
  volume: number
  setVolume: (value: number) => void
  playbackRate: number
  setPlaybackRate: (value: number) => void
  playedSeconds: number
  loadedSeconds: number
  duration: number
  playerRef: MutableRefObject<ReactPlayer>
  className?: string
  onClick?: MouseEventHandler
  handleFullscreen: () => void
  isFullscreen: boolean
}

export const Controls = (props: Props) => {
  const seek = (value: number) => {
    props.playerRef.current.seekTo(value, 'seconds')
  }

  const changeVolume = (value: number) => {
    props.setVolume(value)
  }

  const changePlaybackRate = (value: number) => {
    props.setPlaybackRate(value)
  }

  return (
    <>
      <div className='absolute left-0 top-0 h-full w-full'> </div>
      <div
        onClick={props.onClick}
        className={`absolute bottom-0 left-0 right-0 flex flex-col items-center justify-between bg-black bg-opacity-75 p-4 ${props.className}`}
      >
        <div className='flex w-full items-center justify-start gap-4'>
          <button
            onClick={() => props.setPlaying(!props.playing)}
            className='text-white'
          >
            {props.playing ? (
              <PauseIcon className='h-6 w-6' />
            ) : (
              <PlayIcon className='h-6 w-6' />
            )}
          </button>

          <div className='flex w-full items-center'>
            <Range
              value={props.playedSeconds}
              max={props.duration}
              loaded={props.loadedSeconds}
              onChange={seek}
              className='mx-4 w-full'
              controller
            />
            <p className='flex gap-1 text-white'>
              <span>{dateService.secondsToHI(props.playedSeconds)}</span>
              <span>/</span>
              <span>{dateService.secondsToHI(props.duration)}</span>
            </p>
          </div>
        </div>
        <div className='mt-2 flex w-full items-center justify-start gap-4'>
          <div className='flex w-40 items-center gap-3'>
            <button
              onClick={() => props.setMuted(!props.muted)}
              className='text-white'
            >
              {props.muted || props.volume === 0 ? (
                <MuteIcon className='h-6 w-6' />
              ) : (
                <UnmuteIcon className='h-6 w-6' />
              )}
            </button>
            <Range
              value={props.volume}
              max={1}
              onChange={changeVolume}
              controller
              className='w-20 flex-1'
            />
          </div>

          <div className='flex flex-1 items-center justify-end gap-3'>
            <div className='flex items-center gap-2 px-1'>
              <label className='mr-2 text-white'>Speed</label>
              <Select
                className={
                  'w-16 bg-primary py-1 ps-4 text-white focus:outline-none'
                }
                optionsClassName={`bg-primary bottom-full !top-auto text-white !rounded-b-none rounded-t`}
                value={props.playbackRate}
                onSelect={value =>
                  changePlaybackRate(
                    typeof value === 'number' ? value : parseFloat(value),
                  )
                }
                options={[
                  { label: '0.5x', value: 0.5 },
                  { label: '1x', value: 1 },
                  { label: '1.5x', value: 1.5 },
                  { label: '2x', value: 2 },
                ]}
              />
            </div>

            <button onClick={props.handleFullscreen} className='text-white'>
              {props.isFullscreen ? (
                <ExitFullscreenIcon className='h-6 w-6' />
              ) : (
                <FullscreenIcon className='h-6 w-6' />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
