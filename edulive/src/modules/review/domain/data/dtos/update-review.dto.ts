import { ID } from 'src/core/types/id'

export type UpdateReviewDto = {
  reviewId: ID
  userId: ID
  rating?: number
  comment?: string
}
