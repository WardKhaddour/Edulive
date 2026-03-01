import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { UpdateReviewDto } from '../data/dtos/update-review.dto'
import { ReviewRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class UpdateReviewUseCase {
  constructor(
    private readonly reviewRepository: ReviewRepository,
    private readonly userRepository: UserRepository,
    private readonly courseRepository: CourseRepository,
  ) {}

  async execute({ reviewId, userId, rating, comment }: UpdateReviewDto) {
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
    if (rating && (rating < 1 || rating > 5)) {
      throw new BadRequestException()
    }

    const course = await this.courseRepository.findById(review.course.id)
    if (!course) {
      throw new BadRequestException()
    }

    const newRating = rating ?? review.rating

    const newRate =
      ((course.rate || 0) * (course.totalReviews || 0) -
        review.rating +
        newRating) /
      (course.totalReviews || 1)

    const [updatedReview] = await Promise.all([
      this.reviewRepository.update(review.id, {
        comment,
        rating: newRating,
      }),
      this.courseRepository.update(course.id, {
        rate: newRate,
      }),
    ])

    return updatedReview
  }
}
