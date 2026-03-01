import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { TeacherSubscription as TeacherSubscriptionModel } from '../../domain/models/teacher-subscription.model'
import { TeacherSubscriptionRepository } from '../../domain/repositories/teacher-subscription.repository.abstract'
import { TeacherSubscription } from '../entities/teacher-subscription.entity'

export class TeacherSubscriptionRepositoryImpl extends TeacherSubscriptionRepository {
  constructor(
    @InjectRepository(TeacherSubscription)
    private readonly teacherSubscriptionRepository: Repository<TeacherSubscription>,
  ) {
    super()
  }
  async findSubscribers(userId: ID): Promise<TeacherSubscriptionModel[]> {
    return this.teacherSubscriptionRepository.find({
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
  ): Promise<TeacherSubscriptionModel | null> {
    return this.teacherSubscriptionRepository.findOne({
      where: {
        observerId,
        subjectId,
      },
    })
  }

  add(
    record: Omit<TeacherSubscription, 'id' | 'observerId' | 'subjectId'>,
  ): Promise<TeacherSubscriptionModel> {
    const subscription = this.teacherSubscriptionRepository.create(record)
    return this.teacherSubscriptionRepository.save(subscription)
  }

  async delete(id: ID): Promise<TeacherSubscriptionModel | null> {
    const subscription = await this.teacherSubscriptionRepository.findOne({
      where: { id },
    })

    if (!subscription) {
      throw new Error('Subscription not found')
    }

    await this.teacherSubscriptionRepository.remove(subscription)
    return subscription
  }
}
