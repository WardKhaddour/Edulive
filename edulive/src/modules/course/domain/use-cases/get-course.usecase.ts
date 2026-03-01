import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { CartRepository } from 'src/modules/cart/domain/repositories/cart.repository.abstract'
import { Course } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'

@Injectable()
export class GetCourseUseCase {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly cartRepository: CartRepository,
  ) {}

  async execute(id: ID, userId?: ID): Promise<Course> {
    const course = await this.courseRepository.findById(id)
    if (!course) {
      throw new NotFoundException()
    }
    return {
      ...course,
      isEnrolled: await this.isEnrolled(userId, course.id),
      isAddedToCart: await this.isAddedToCart(userId, course.id),
    }
  }

  private async isAddedToCart(userId?: ID, courseId?: ID) {
    const cart = await this.cartRepository.find({
      userId,
    })
    if (!cart) {
      return false
    }
    const isAddedToCart = cart?.courses.find(course => course.id === courseId)
    return Boolean(isAddedToCart)
  }

  private async isEnrolled(userId?: ID, courseId?: ID) {
    const course = await this.courseRepository.findById(courseId || '')
    if (!course) {
      return false
    }

    const isEnrolled = course.enrollments?.find(
      enrollment => enrollment.user.id === userId,
    )

    return Boolean(isEnrolled)
  }
}
