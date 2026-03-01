import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Review as ReviewModel } from '../../domain/models/review.model'

import { ReviewRepository } from '../../domain/repositories/report.repository.abstract'
import { Review } from '../entities/review.entity'

export class ReviewRepositoryImpl extends ReviewRepository {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {
    super()
  }

  async findAll(): Promise<ReviewModel[]> {
    return this.reviewRepository.find({
      relations: ['user', 'course'],
    })
  }

  async find(where: Record<string, any>): Promise<ReviewModel | null> {
    return this.reviewRepository.findOne({
      where,
      relations: ['user', 'course'],
    })
  }

  async findById(id: ID): Promise<ReviewModel | null> {
    return this.reviewRepository.findOne({
      where: { id },
      relations: ['user', 'course'],
    })
  }

  async add(record: Omit<ReviewModel, 'id'>): Promise<ReviewModel> {
    const reviewEntity = this.reviewRepository.create(record)
    return this.reviewRepository.save(reviewEntity)
  }

  async update(
    id: ID,
    record: Partial<Omit<ReviewModel, 'id'>>,
  ): Promise<ReviewModel | null> {
    const reviewToUpdate = await this.reviewRepository.preload({
      id,
      ...record,
    })
    if (!reviewToUpdate) {
      throw new Error(`Review with ID ${id} not found`)
    }
    return this.reviewRepository.save(reviewToUpdate)
  }

  async delete(id: ID): Promise<ReviewModel | null> {
    const reviewToDelete = await this.reviewRepository.findOne({
      where: { id },
    })
    if (!reviewToDelete) {
      throw new Error(`Review with ID ${id} not found`)
    }
    await this.reviewRepository.remove(reviewToDelete)
    return reviewToDelete
  }
}
