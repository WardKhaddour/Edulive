import { GraphQLClient } from '@/common/graphql/client'
import { AddReviewDto } from '../dtos/add-review.dto'
import { ADD_REVIEW } from '../mutations/add-review.mutation'

export interface IAddReviewUseCase {
  execute(review: AddReviewDto): Promise<void>
}

export class AddReviewUseCase implements IAddReviewUseCase {
  constructor(private readonly client: GraphQLClient) {}
  execute(review: AddReviewDto): Promise<void> {
    return this.client.authorize().request(ADD_REVIEW, review)
  }
}
