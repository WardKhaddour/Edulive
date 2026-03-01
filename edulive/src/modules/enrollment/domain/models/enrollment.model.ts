import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/domain/models/course.model'
import { User } from 'src/modules/user/domain/models/user.model'

export class Enrollment {
  id: ID
  user: User
  course: Course
  enrolledAt: Date
}
