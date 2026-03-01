import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { CourseSubscriptionRepository } from '../../domain/repositories/course-subscription.repository.abstract'
import { CourseSubscriptionService } from '../../domain/services/course-subscription.service.abstract'

@Injectable()
export class CourseSubscriptionServiceImpl extends CourseSubscriptionService {
  constructor(
    private readonly courseSubscriptionRepository: CourseSubscriptionRepository,
  ) {
    super()
  }

  async notifyObservers(subjectId: ID, message: string) {
    const observers =
      await this.courseSubscriptionRepository.findSubscribers(subjectId)

    observers.map(({ observer }) => {
      const { email } = observer
      console.log(`Sending ${message} to ${email}`)
    })
  }
}
