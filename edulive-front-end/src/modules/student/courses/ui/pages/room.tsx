import { socket } from '@/modules/web-rtc/socket'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { LessonRoom } from '../components/LessonRoom/LessonRoom'

export const Room = () => {
  const { roomId = '' } = useParams()
  useEffect(() => {
    socket.connect()
    return () => {
      socket.disconnect()
    }
  }, [])

  return <LessonRoom roomId={roomId} />
}
