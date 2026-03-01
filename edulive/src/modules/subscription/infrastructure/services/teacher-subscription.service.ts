import { ID } from 'src/core/types/id'
import { TeacherSubscriptionRepository } from '../../domain/repositories/teacher-subscription.repository.abstract'
import { TeacherSubscriptionService } from '../../domain/services/teacher-subscription.service.abstract'
import { Injectable } from '@nestjs/common'

@Injectable()
export class TeacherSubscriptionServiceImpl extends TeacherSubscriptionService {
  constructor(
    private readonly teacherSubscriptionRepository: TeacherSubscriptionRepository,
  ) {
    super()
  }

  async notifyObservers(subjectId: ID, message: string) {
    const observers =
      await this.teacherSubscriptionRepository.findSubscribers(subjectId)

    observers.map(({ observer }) => {
      const { email } = observer
      console.log(`Sending ${message} to ${email}`)
    })
  }
}
