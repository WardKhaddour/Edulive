import { ID } from '@/common/types/id.type'
import { CategoryResponseDto } from './category-response.dto'
import { LessonResponseDto } from './lesson-response.dto'

type Review = {
  id: ID
  user: {
    id: ID
    firstName: string
    lastName: string
    avatar: string[]
  }
  rating: number
  comment: string
}

type Author = {
  id: ID
  firstName: string
  lastName: string
  avatar: string[]
}

type Details =
  | {
      type: 'L'
      details: {
        id: ID
        startDate: string
        endDate: string
        capacity: number
        totalRegisteredStudents: number
      }
    }
  | {
      type: 'R'
      details: {
        folders: {
          id: ID
          name: string
          order: number
          lessons: LessonResponseDto[]
        }[]
      }
    }
export type CourseDetailsResponseDto = {
  id: ID
  name: string
  price: number
  cover: string[]
  intro: string[]
  description: string
  totalReviews: number
  rate: number
  author: Author
  categories: CategoryResponseDto[]
  reviews: Review[]
  isAddedToCart: boolean
  isEnrolled: boolean
} & Details
