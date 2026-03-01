import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Review } from '../models/review.model'

export abstract class ReviewRepository implements GenericRepository<Review> {
  abstract findAll(filter?: Record<string, any>): Promise<Review[]>
  abstract findById(id: ID): Promise<Review | null>
  abstract find(where: Record<string, any>): Promise<Review | null>
  abstract add(
    record: Omit<Review, 'id'>,
    ...additional: any[]
  ): Promise<Review>
  abstract update(
    id: ID,
    record: Partial<Omit<Review, 'id'>>,
  ): Promise<Review | null>
  abstract delete(id: ID): Promise<Review | null>
}
