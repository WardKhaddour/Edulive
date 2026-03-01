import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { DeleteReviewDto } from '../data/dtos/delete-review.dto'
import { ReviewRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class DeleteReviewUseCase {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly userRepository: UserRepository,
    private readonly courseRepository: CourseRepository,
  ) {}

  async execute({ reviewId, userId }: DeleteReviewDto) {
    const [user, review] = await Promise.all([
      this.userRepository.findById(userId),
      this.reviewRepository.findById(reviewId),
    ])

    if (!user) {
      throw new UnauthorizedException()
    }
    if (!review) {
      throw new BadRequestException()
    }
    if (review.user.id !== user.id) {
      throw new UnauthorizedException()
    }
    const course = await this.courseRepository.findById(review.course.id)
    if (!course) {
      throw new BadRequestException()
    }

    const newTotalReviews = (course.totalReviews || 0) - 1
    let newRate
    if (newTotalReviews > 0) {
      newRate =
        ((course.rate || 0) * (course.totalReviews || 0) - review.rating) /
        newTotalReviews
    } else {
      newRate = 0
    }

    const [deletedReview] = await Promise.all([
      this.reviewRepository.delete(review.id),
      this.courseRepository.update(course.id, {
        totalReviews: newTotalReviews,
        rate: newRate,
      }),
    ])

    return deletedReview
  }
}
