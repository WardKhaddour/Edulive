import { ID } from '@/common/types/id.type'
import { Category } from './category.model'
import { Lesson } from './lesson.model'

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
          lessons: Lesson[]
        }[]
      }
    }

export type CourseDetails = {
  id: ID
  name: string
  price: number
  cover: string[]
  intro: string[]
  description: string
  totalReviews: number
  rate: number
  author: Author
  categories: Category[]
  reviews: Review[]
  isAddedToCart: boolean
  isEnrolled: boolean
} & Details
