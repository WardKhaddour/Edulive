import { ID } from 'src/core/types/id'
import { TeacherSubscription } from '../models/teacher-subscription.model'

export abstract class TeacherSubscriptionRepository {
  abstract findSubscribers(userId: ID): Promise<TeacherSubscription[]>

  abstract findOne(
    observerId: ID,
    subjectId: ID,
  ): Promise<TeacherSubscription | null>

  abstract add(
    record: Omit<TeacherSubscription, 'id' | 'observerId' | 'subjectId'>,
  ): Promise<TeacherSubscription>

  abstract delete(id: ID): Promise<TeacherSubscription | null>
}
