import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { EnrollmentRepository } from 'src/modules/enrollment/domain/repositories/enrollment.repository.abstract'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { AddReviewDto } from '../data/dtos/add-review.dto'
import { ReviewRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class AddReviewUseCase {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly courseRepository: CourseRepository,
    private readonly userRepository: UserRepository,
    private readonly enrollmentsRepository: EnrollmentRepository,
  ) {}

  async execute({ courseId, userId, rating, comment }: AddReviewDto) {
    const [user, course] = await Promise.all([
      this.userRepository.findById(userId),
      this.courseRepository.findById(courseId),
    ])

    if (!user) {
      throw new UnauthorizedException()
    }
    if (!course) {
      throw new BadRequestException()
    }
    if (rating < 1 || rating > 5) {
      throw new BadRequestException()
    }

    const existingEnrollment = await this.enrollmentsRepository.find({
      user: { id: userId },
      course: { id: courseId },
    })
    if (!existingEnrollment) {
      throw new UnauthorizedException()
    }

    const existingReview = await this.reviewRepository.find({
      user: { id: userId },
      course: { id: courseId },
    })
    if (existingReview) {
      throw new ConflictException()
    }

    const newTotalReviews = (course.totalReviews || 0) + 1
    const newRate =
      ((course.rate || 0) * (course.totalReviews || 0) + rating) /
      newTotalReviews

    const [review] = await Promise.all([
      this.reviewRepository.add({
        user,
        course,
        rating,
        comment,
      }),
      this.courseRepository.update(courseId, {
        totalReviews: newTotalReviews,
        rate: newRate,
      }),
    ])

    return review
  }
}
