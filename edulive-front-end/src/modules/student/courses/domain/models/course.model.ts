import { ID } from '@/common/types/id.type'
import { Category } from './category.model'

export type Course = {
  id: ID
  name: string
  price: number
  cover: string[]
  rate: number
  totalReviews: number
  author: {
    id: ID
    firstName: string
    lastName: string
    avatar: string[]
  }
  categories: Category[]
  type: 'L' | 'R'
  isAddedToCart: boolean
  isEnrolled: boolean
}
