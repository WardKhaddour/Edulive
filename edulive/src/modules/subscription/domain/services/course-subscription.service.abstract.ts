import { ID } from 'src/core/types/id'

export abstract class CourseSubscriptionService {
  abstract notifyObservers(courseId: ID, message: string): Promise<void>
}
