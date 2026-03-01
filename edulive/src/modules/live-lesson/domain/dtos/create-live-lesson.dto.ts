import { ID } from 'src/core/types/id'

export interface CreateLiveLessonDto {
  name: string
  course: ID
  date: Date
  time: Date
  duration: number
}
