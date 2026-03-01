import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { CourseSubscription as CourseSubscriptionModel } from '../../domain/models/course-subscription.model'
import { CourseSubscriptionRepository } from '../../domain/repositories/course-subscription.repository.abstract'
import { CourseSubscription } from '../entities/course-subscription.entity'

export class CourseSubscriptionRepositoryImpl extends CourseSubscriptionRepository {
  constructor(
    @InjectRepository(CourseSubscription)
    private readonly courseSubscriptionRepository: Repository<CourseSubscription>,
  ) {
    super()
  }
  findSubscribers(userId: ID): Promise<CourseSubscriptionModel[]> {
    return this.courseSubscriptionRepository.find({
      where: {
        subjectId: userId,
      },
      relations: {
        observer: true,
      },
    })
  }

  findOne(
    observerId: ID,
    subjectId: ID,
  ): Promise<CourseSubscriptionModel | null> {
    return this.courseSubscriptionRepository.findOne({
      where: {
        observerId,
        subjectId,
      },
    })
  }

  add(
    record: Omit<CourseSubscription, 'id' | 'observerId' | 'subjectId'>,
  ): Promise<CourseSubscriptionModel> {
    const subscription = this.courseSubscriptionRepository.create(record)
    return this.courseSubscriptionRepository.save(subscription)
  }

  async delete(id: ID): Promise<CourseSubscriptionModel | null> {
    const subscription = await this.courseSubscriptionRepository.findOne({
      where: { id },
    })

    if (!subscription) {
      throw new Error('Subscription not found')
    }

    await this.courseSubscriptionRepository.remove(subscription)
    return subscription
  }
}
