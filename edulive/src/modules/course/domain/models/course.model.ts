import { ID } from 'src/core/types/id'
import { Category } from 'src/modules/category/domain/models/category.model'
import { Enrollment } from 'src/modules/enrollment/domain/models/enrollment.model'
import { Report } from 'src/modules/report/domain/models/report.model'
import { Review } from 'src/modules/review/domain/models/review.model'
import { User } from 'src/modules/user/domain/models/user.model'
import { LiveCourseDetails } from './live-course-details.model'
import { RegularCourseDetails } from './regular-course-details.model'

export enum CourseType {
  REGULAR = 'R',
  LIVE = 'L',
}
export class Course {
  id: ID
  name: string
  authorId: ID
  author: User
  price: number
  rate?: number
  isDraft?: boolean
  cover: string[]
  intro?: string[]
  categories: Category[]
  enrollments: Enrollment[]
  description?: string
  totalHours?: number
  totalReviews?: number
  reports?: Report[]
  reviews?: Review[]
  type: CourseType
  regularCourseDetails?: RegularCourseDetails
  liveCourseDetails?: LiveCourseDetails
  isEnrolled?: boolean
  isAddedToCart?: boolean
}
