import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/domain/models/user.model'
import { Course } from '../../../course/domain/models/course.model'

export class CourseSubscription {
  id: ID
  observerId: ID
  observer: User
  subjectId: ID
  subject: Course
}
