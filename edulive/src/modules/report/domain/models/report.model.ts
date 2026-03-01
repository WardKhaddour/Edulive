import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/domain/models/course.model'
import { User } from 'src/modules/user/domain/models/user.model'

export class Report {
  id: ID
  user: User
  course: Course
  message: string
  createdAt: Date
}
