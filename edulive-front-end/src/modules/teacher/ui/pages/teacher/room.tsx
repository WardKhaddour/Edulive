import { DataLoader } from '@/common/ui/components'
import { socketEvents, socketListeners } from '@/modules/web-rtc/constants'
import { socket } from '@/modules/web-rtc/socket'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { LessonRoom } from '../../components/LessonRoom/LessonRoom'

export const Room = () => {
  const { roomId = '' } = useParams()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    socket.emit(socketEvents.CREATE_ROOM, { roomId })
    socket.on(socketListeners.ROOM_CREATED, (room: string) => {
      if (roomId === room) {
        setIsLoading(false)
      }
    })

    return () => {
      socket.off(socketListeners.ROOM_CREATED)
    }
  }, [roomId])

  useEffect(() => {
    socket.connect()
    return () => {
      socket.disconnect()
    }
  }, [])

  if (isLoading) {
    return <DataLoader />
  }
  return <LessonRoom roomId={roomId} />
}
