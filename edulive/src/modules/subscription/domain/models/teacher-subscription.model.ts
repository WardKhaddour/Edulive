import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/domain/models/user.model'

export class TeacherSubscription {
  id: ID
  observerId: ID
  observer: User
  subjectId: ID
  subject: User
}
