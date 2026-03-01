import { ID } from 'src/core/types/id'

export type AddReviewDto = {
  courseId: ID
  userId: ID
  rating: number
  comment?: string
}
