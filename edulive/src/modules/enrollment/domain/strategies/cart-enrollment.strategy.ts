import { Injectable } from '@nestjs/common'
import { Cart } from 'src/modules/cart/domain/models/cart.model'
import { CartRepository } from 'src/modules/cart/domain/repositories/cart.repository.abstract'
import { ClearCartUseCase } from 'src/modules/cart/domain/use-cases/clear-cart.usecase'
import { CreatePaymentUseCase } from 'src/modules/payment/domain/data/usecases/create-payment.usecase'
import { User } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'

import { ID } from 'src/core/types/id'
import { LiveCourseDetailsRepository } from 'src/modules/course/domain/repositories/live-course-details.repository.abstract'
import { EnrollmentStrategy } from '../adapters/enrollment.strategy.abstract'
import { Enrollment } from '../models/enrollment.model'
import { EnrollmentRepository } from '../repositories/enrollment.repository.abstract'

@Injectable()
export class CartEnrollmentStrategy extends EnrollmentStrategy<Cart> {
  constructor(
    userRepository: UserRepository,
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly cartRepository: CartRepository,
    private readonly createPaymentUseCase: CreatePaymentUseCase,
    private readonly clearCartUseCase: ClearCartUseCase,
    private readonly liveCourseDetailsRepository: LiveCourseDetailsRepository,
  ) {
    super(userRepository)
  }
  protected getEntity(userId: ID) {
    return this.cartRepository.find(this.cartRepository.find({ userId }))
  }
  protected async checkEnrollment(userId: ID, cart: Cart): Promise<boolean> {
    const existingEnrollments = cart.courses.map(async course => {
      const enrollment = await this.enrollmentRepository.find({
        user: { id: userId },
        course: { id: course.id },
      })

      return enrollment
    })
    return (await Promise.all(existingEnrollments)).some(Boolean)
  }
  protected checkCapacity(cart: Cart): boolean {
    const hasCapacities = cart.courses.map(course => {
      if (course.regularCourseDetails) {
        return true
      }
      const details = course?.liveCourseDetails
      return details && details?.totalRegisteredStudents < details?.capacity
    })
    return hasCapacities.every(Boolean)
  }

  protected async createEnrollments(
    user: User,
    cart: Cart,
  ): Promise<Enrollment[]> {
    const enrollmentTime = new Date(Date.now())

    const enrollments = cart.courses.map(course => {
      const enrollment = new Enrollment()
      enrollment.course = course
      enrollment.enrolledAt = enrollmentTime
      enrollment.user = user
      return this.enrollmentRepository.add(enrollment)
    })
    return await Promise.all(enrollments)
  }

  protected async handlePayment(
    userId: ID,
    cart: Cart,
    currency?: string | undefined,
  ) {
    const totalPrice = cart.courses.reduce(
      (price, course) => price + course.price,
      0,
    )
    return this.createPaymentUseCase.execute({
      currency,
      amount: totalPrice,
      boughtEntityId: cart.id,
      userId,
    })
  }
  protected async postEnrollmentAction(userId: ID, cart: Cart) {
    await this.clearCartUseCase.execute(userId)
    const liveCoursesDetails = cart.courses.filter(
      course => course.liveCourseDetails,
    )
    if (!liveCoursesDetails) {
      return
    }

    liveCoursesDetails.forEach(async course => {
      if (!course.liveCourseDetails?.id) {
        return
      }
      await this.liveCourseDetailsRepository.update(
        course?.liveCourseDetails?.id,
        {
          ...course?.liveCourseDetails,
          totalRegisteredStudents:
            course?.liveCourseDetails.totalRegisteredStudents + 1,
        },
      )
    })
  }
}
