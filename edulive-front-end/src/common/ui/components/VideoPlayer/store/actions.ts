// actions.ts
export enum ActionType {
  SET_PLAYING = 'SET_PLAYING',
  SET_MUTED = 'SET_MUTED',
  SET_VOLUME = 'SET_VOLUME',
  SET_PLAYBACK_RATE = 'SET_PLAYBACK_RATE',
  SET_DURATION_SECONDS = 'SET_DURATION_SECONDS',
  SET_PLAYED_SECONDS = 'SET_PLAYED_SECONDS',
  SET_LOADED_SECONDS = 'SET_LOADED_SECONDS',
  SET_FULL_SCREEN = 'SET_FULL_SCREEN',
}

export type Action =
  | { type: ActionType.SET_PLAYING; payload: boolean }
  | { type: ActionType.SET_MUTED; payload: boolean }
  | { type: ActionType.SET_VOLUME; payload: number }
  | { type: ActionType.SET_PLAYBACK_RATE; payload: number }
  | { type: ActionType.SET_DURATION_SECONDS; payload: number }
  | { type: ActionType.SET_PLAYED_SECONDS; payload: number }
  | { type: ActionType.SET_LOADED_SECONDS; payload: number }
  | { type: ActionType.SET_FULL_SCREEN; payload: boolean }

export const setPlaying = (playing: boolean): Action => ({
  type: ActionType.SET_PLAYING,
  payload: playing,
})

export const setMuted = (muted: boolean): Action => ({
  type: ActionType.SET_MUTED,
  payload: muted,
})

export const setVolume = (volume: number): Action => ({
  type: ActionType.SET_VOLUME,
  payload: volume,
})

export const setPlaybackRate = (playbackRate: number): Action => ({
  type: ActionType.SET_PLAYBACK_RATE,
  payload: playbackRate,
})

export const setDurationSeconds = (duration: number): Action => ({
  type: ActionType.SET_DURATION_SECONDS,
  payload: duration,
})

export const setPlayedSeconds = (played: number): Action => ({
  type: ActionType.SET_PLAYED_SECONDS,
  payload: played,
})

export const setLoadedSeconds = (loaded: number): Action => ({
  type: ActionType.SET_LOADED_SECONDS,
  payload: loaded,
})

export const toggleFullscreen = (fullscreen: boolean): Action => ({
  type: ActionType.SET_FULL_SCREEN,
  payload: fullscreen,
})
