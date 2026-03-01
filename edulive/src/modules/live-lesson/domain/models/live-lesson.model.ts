import { ID } from 'src/core/types/id'
import { LiveCourseDetails } from 'src/modules/course/domain/models/live-course-details.model'

export class LiveLesson {
  id: ID
  authorId: ID
  name: string
  liveCourse: LiveCourseDetails
  date: Date
  time: Date
  duration: number
}
