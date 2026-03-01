import { ID } from 'src/core/types/id'

export abstract class TeacherSubscriptionService {
  abstract notifyObservers(teacherId: ID, message: string): Promise<void>
}
