import { Injectable } from '@nestjs/common'
import { BadRequestException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/domain/models/course.model'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { LiveCourseDetailsRepository } from 'src/modules/course/domain/repositories/live-course-details.repository.abstract'
import { CreatePaymentUseCase } from 'src/modules/payment/domain/data/usecases/create-payment.usecase'
import { User } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { EnrollmentStrategy } from '../adapters/enrollment.strategy.abstract'
import { EnrollmentOptions } from '../adapters/enrollment.strategy.interface'
import { Enrollment } from '../models/enrollment.model'
import { EnrollmentRepository } from '../repositories/enrollment.repository.abstract'

@Injectable()
export class CourseEnrollmentStrategy extends EnrollmentStrategy<Course> {
  constructor(
    userRepository: UserRepository,
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly courseRepository: CourseRepository,
    private readonly liveCourseDetailsRepository: LiveCourseDetailsRepository,
    private readonly createPaymentUseCase: CreatePaymentUseCase,
  ) {
    super(userRepository)
  }
  protected getEntity(_: ID, { courseId }: EnrollmentOptions) {
    if (!courseId) {
      throw new BadRequestException()
    }
    return this.courseRepository.findById(courseId)
  }
  protected async checkEnrollment(
    userId: ID,
    course: Course,
  ): Promise<boolean> {
    const enrollment = await this.enrollmentRepository.find({
      user: { id: userId },
      course: { id: course.id },
    })
    return Boolean(enrollment)
  }
  protected checkCapacity(course: Course): Promise<boolean> | boolean {
    if (course.regularCourseDetails) {
      return true
    }
    const details = course?.liveCourseDetails
    return Boolean(
      details && details?.totalRegisteredStudents < details?.capacity,
    )
  }
  protected async createEnrollments(user: User, course: Course) {
    const newEnrollment = new Enrollment()
    newEnrollment.course = course
    newEnrollment.enrolledAt = new Date(Date.now())
    newEnrollment.user = user
    const enrollment = await this.enrollmentRepository.add(newEnrollment)
    return [enrollment]
  }
  protected async handlePayment(
    userId: ID,
    course: Course,
    currency?: string | undefined,
  ) {
    return this.createPaymentUseCase.execute({
      currency,
      amount: course.price,
      boughtEntityId: course.id,
      userId,
    })
  }
  protected async postEnrollmentAction(_: ID, course?: Course) {
    if (course && course.regularCourseDetails) {
      return
    }
    if (!course?.liveCourseDetails?.id) {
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
  }
}
