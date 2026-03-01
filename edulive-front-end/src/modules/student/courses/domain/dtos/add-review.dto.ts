import { ID } from '@/common/types/id.type'

export type AddReviewDto = {
  courseId: ID
  rating: number
  comment: string
}
