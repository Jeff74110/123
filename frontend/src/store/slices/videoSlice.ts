import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface VideoState {
  currentVideo: {
    id: string
    url: string
    title: string
    duration: number
  } | null
  isPlaying: boolean
  currentTime: number
  volume: number
  playbackRate: number
  isFullscreen: boolean
  isLoading: boolean
  error: string | null
}

const initialState: VideoState = {
  currentVideo: null,
  isPlaying: false,
  currentTime: 0,
  volume: 1,
  playbackRate: 1,
  isFullscreen: false,
  isLoading: false,
  error: null,
}

const videoSlice = createSlice({
  name: 'video',
  initialState,
  reducers: {
    setCurrentVideo: (state, action: PayloadAction<{ id: string; url: string; title: string; duration: number }>) => {
      state.currentVideo = action.payload
      state.currentTime = 0
      state.isPlaying = false
    },
    playVideo: (state) => {
      state.isPlaying = true
    },
    pauseVideo: (state) => {
      state.isPlaying = false
    },
    setCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload
    },
    setPlaybackRate: (state, action: PayloadAction<number>) => {
      state.playbackRate = action.payload
    },
    toggleFullscreen: (state) => {
      state.isFullscreen = !state.isFullscreen
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    resetVideo: (state) => {
      state.currentVideo = null
      state.isPlaying = false
      state.currentTime = 0
      state.isFullscreen = false
      state.error = null
    },
  },
})

export const {
  setCurrentVideo,
  playVideo,
  pauseVideo,
  setCurrentTime,
  setVolume,
  setPlaybackRate,
  toggleFullscreen,
  setLoading,
  setError,
  resetVideo,
} = videoSlice.actions

export default videoSlice.reducer