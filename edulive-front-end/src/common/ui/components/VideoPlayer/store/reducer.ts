import { useCallback, useReducer } from 'react'
import { Action, ActionType } from './actions'

type State = {
  playing: boolean
  muted: boolean
  volume: number
  playbackRate: number
  durationSeconds: number
  playedSeconds: number
  loadedSeconds: number
  isFullscreen: boolean
}

export const initialState: State = {
  playing: false,
  muted: false,
  volume: 0.8,
  playbackRate: 1.0,
  durationSeconds: 0,
  playedSeconds: 0,
  loadedSeconds: 0,
  isFullscreen: false,
}

export const videoPlayerReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case ActionType.SET_PLAYING:
      return { ...state, playing: action.payload }
    case ActionType.SET_MUTED:
      return { ...state, muted: action.payload }
    case ActionType.SET_VOLUME:
      return { ...state, volume: action.payload }
    case ActionType.SET_PLAYBACK_RATE:
      return { ...state, playbackRate: action.payload }
    case ActionType.SET_DURATION_SECONDS:
      return { ...state, durationSeconds: action.payload }
    case ActionType.SET_PLAYED_SECONDS:
      return { ...state, playedSeconds: action.payload }
    case ActionType.SET_LOADED_SECONDS:
      return { ...state, loadedSeconds: action.payload }
    case ActionType.SET_FULL_SCREEN:
      return { ...state, isFullscreen: action.payload }
    default:
      return state
  }
}

export const usePlayer = () => {
  const [state, dispatch] = useReducer(videoPlayerReducer, initialState)

  const setPlaying = useCallback((playing: boolean) => {
    dispatch({ type: ActionType.SET_PLAYING, payload: playing })
  }, [])

  const setMuted = useCallback((muted: boolean) => {
    dispatch({ type: ActionType.SET_MUTED, payload: muted })
  }, [])

  const setVolume = useCallback((volume: number) => {
    dispatch({ type: ActionType.SET_VOLUME, payload: volume })
  }, [])

  const setPlaybackRate = useCallback((playbackRate: number) => {
    dispatch({ type: ActionType.SET_PLAYBACK_RATE, payload: playbackRate })
  }, [])

  const setDurationSeconds = useCallback((durationSeconds: number) => {
    dispatch({
      type: ActionType.SET_DURATION_SECONDS,
      payload: durationSeconds,
    })
  }, [])

  const setPlayedSeconds = useCallback((playedSeconds: number) => {
    dispatch({ type: ActionType.SET_PLAYED_SECONDS, payload: playedSeconds })
  }, [])

  const setLoadedSeconds = useCallback((loadedSeconds: number) => {
    dispatch({ type: ActionType.SET_LOADED_SECONDS, payload: loadedSeconds })
  }, [])

  const setFullscreen = useCallback((isFullscreen: boolean) => {
    dispatch({ type: ActionType.SET_FULL_SCREEN, payload: isFullscreen })
  }, [])

  return {
    state,

    setPlaying,
    setMuted,
    setVolume,
    setPlaybackRate,
    setDurationSeconds,
    setPlayedSeconds,
    setLoadedSeconds,
    setFullscreen,
  }
}
