import { ID } from 'src/core/types/id'
import { CourseSubscription } from '../models/course-subscription.model'

export abstract class CourseSubscriptionRepository {
  abstract findSubscribers(userId: ID): Promise<CourseSubscription[]>

  abstract findOne(
    observerId: ID,
    subjectId: ID,
  ): Promise<CourseSubscription | null>

  abstract add(
    record: Omit<CourseSubscription, 'id' | 'observerId' | 'subjectId'>,
  ): Promise<CourseSubscription>

  abstract delete(id: ID): Promise<CourseSubscription | null>
}
