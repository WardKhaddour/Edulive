import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { CartRepository } from 'src/modules/cart/domain/repositories/cart.repository.abstract'
import { CoursesFilterDto } from '../dtos/courses-filter.dto'
import { Course } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'
@Injectable()
export class GetCoursesUseCase {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly cartRepository: CartRepository,
  ) {}

  async execute(userId?: ID, filter?: CoursesFilterDto): Promise<Course[]> {
    const courses = await this.courseRepository.findAll(this.getFilters(filter))

    return Promise.all(
      courses.map(async course => ({
        ...course,
        isAddedToCart: await this.isAddedToCart(userId, course.id),
        isEnrolled: await this.isEnrolled(userId, course.id),
      })),
    )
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

  private getFilters(filter?: CoursesFilterDto) {
    if (!filter) {
      return undefined
    }
    const { search, enrolled, categories, author } = filter
    const coursesFilter = Object.entries({
      name: search,
      user: { id: enrolled?.userId },
      categories,
      authorId: author,
    }).reduce(
      (acc, [key, value]) => {
        if (value) {
          acc[key as string] = value
        }
        return acc
      },
      {} as Record<string, unknown>,
    )

    return coursesFilter
  }
}
