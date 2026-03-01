import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { Payment } from 'src/modules/payment/domain/models/payment.model'
import { User } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { Enrollment } from '../models/enrollment.model'
import {
  EnrollmentOptions,
  IEnrollmentStrategy,
} from './enrollment.strategy.interface'

export abstract class EnrollmentStrategy<T> implements IEnrollmentStrategy {
  constructor(private readonly userRepository: UserRepository) {}
  async enroll(userId: ID, options: EnrollmentOptions) {
    const [user, entity] = await Promise.all([
      this.userRepository.findById(userId),
      this.getEntity(userId, options),
    ])

    if (!user) {
      throw new UnauthorizedException()
    }
    if (!entity) {
      throw new BadRequestException()
    }
    const isEnrolled = await this.checkEnrollment(userId, entity)

    if (isEnrolled) {
      throw new ConflictException()
    }

    const canEnroll = await this.checkCapacity(entity)

    if (!canEnroll) {
      throw new BadRequestException()
    }

    const payment = await this.handlePayment(userId, entity, options.currency)

    if (!payment) {
      throw new InternalServerErrorException()
    }

    const enrollments = await this.createEnrollments(user, entity)
    await this.postEnrollmentAction(userId, entity)

    return Promise.all(enrollments)
  }

  protected abstract getEntity(
    userId: ID,
    options: EnrollmentOptions,
  ): Promise<T | null>
  protected abstract checkEnrollment(userId: ID, entity: T): Promise<boolean>
  protected abstract checkCapacity(entity: T): Promise<boolean> | boolean
  protected abstract handlePayment(
    userId: ID,
    entity: T,
    currency?: string,
  ): Promise<Payment>
  protected abstract createEnrollments(
    user: User,
    entity: T,
  ): Promise<Enrollment[]>
  protected abstract postEnrollmentAction(
    userId: ID,
    entity?: T,
  ): Promise<void> | void
}
