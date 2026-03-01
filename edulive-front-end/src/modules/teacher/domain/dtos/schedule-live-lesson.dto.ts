import { ID } from '@/common/types/id.type'

export type ScheduleLiveLessonDto = {
  name: string
  course: ID
  date: Date
  time: Date
  duration: number
}
