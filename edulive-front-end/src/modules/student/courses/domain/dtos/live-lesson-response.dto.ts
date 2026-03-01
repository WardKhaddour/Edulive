import { ID } from '@/common/types/id.type'

export type LiveLessonResponseDto = {
  id: ID
  name: string
  date: string
  time: string
  duration: number
}
