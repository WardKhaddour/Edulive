import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { ReviewRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class GetReviewsUseCase {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  async execute(courseId: ID) {
    return this.reviewRepository.findAll({
      course: { id: courseId },
    })
  }
}
