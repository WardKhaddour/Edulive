import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { IEnrollmentStrategy } from '../adapters/enrollment.strategy.interface'
import { Enrollment } from '../models/enrollment.model'
import { CartEnrollmentStrategy } from '../strategies/cart-enrollment.strategy'
import { CourseEnrollmentStrategy } from '../strategies/course-enrollment.strategy'

@Injectable()
export class EnrollInCourseUseCase {
  private enrollmentStrategy: IEnrollmentStrategy
  constructor(
    private readonly courseEnrollmentStrategy: CourseEnrollmentStrategy,
    private readonly cartEnrollmentStrategy: CartEnrollmentStrategy,
  ) {}

  async execute(userId: ID, courseId?: ID): Promise<Enrollment[]> {
    if (courseId) {
      this.enrollmentStrategy = this.courseEnrollmentStrategy
    } else {
      this.enrollmentStrategy = this.cartEnrollmentStrategy
    }
    return this.enrollmentStrategy.enroll(userId, { courseId })
  }
}
