import { ID } from '@/common/types/id.type'
import { CategoryResponseDto } from './category-response.dto'

export type CourseResponseDto = {
  id: ID
  name: string
  price: number
  cover: string[]
  rate: number
  totalReviews: number
  type: 'L' | 'R'
  author: {
    id: ID
    firstName: string
    lastName: string
    avatar: string[]
  }
  categories: CategoryResponseDto[]
  isAddedToCart:boolean
  isEnrolled:boolean
}
