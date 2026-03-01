import { useEffect, useState } from 'react'

export const useLocalStream = () => {
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [isScreenSharing, setIsScreenSharing] = useState(false)

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then(localStream => {
        setStream(localStream)
      })
  }, [])

  const toggleAudio = () => {
    if (stream) {
      stream.getAudioTracks().forEach(track => (track.enabled = !audioEnabled))
      setAudioEnabled(enabled => !enabled)
    }
  }

  const toggleVideo = () => {
    if (stream) {
      stream.getVideoTracks().forEach(track => (track.enabled = !videoEnabled))
      setVideoEnabled(enabled => !enabled)
    }
  }

  const toggleShareScreen = async () => {
    if (isScreenSharing) {
      navigator.mediaDevices
        .getUserMedia({ video: true, audio: true })
        .then(stream => {
          setStream(stream)
          setIsScreenSharing(false)
        })
    } else {
      navigator.mediaDevices.getDisplayMedia({}).then(stream => {
        setStream(stream)
        setIsScreenSharing(true)
      })
    }
  }

  return {
    stream,
    audioEnabled,
    videoEnabled,
    isScreenSharing,
    toggleAudio,
    toggleVideo,
    toggleShareScreen,
  }
}
