import { cacheService, graphQLClient } from '@/common/ioc/app.ioc'
import { AddReviewUseCase } from '../domain/use-cases/add-review.usecase'
import { AddToCartUseCase } from '../domain/use-cases/add-to-cart.usecase'
import { BuyCartUseCase } from '../domain/use-cases/buy-cart.usecase'
import { EnrollInCourseUseCase } from '../domain/use-cases/enroll-in-course.usecase'
import { GetCartUseCase } from '../domain/use-cases/get-cart.usecase'
import { GetCategoriesUseCase } from '../domain/use-cases/get-categories.usecase'
import { GetCourseUseCase } from '../domain/use-cases/get-course.usecase'
import { GetAllCoursesUseCase } from '../domain/use-cases/get-courses.usecase'
import { GetLessonUseCase } from '../domain/use-cases/get-lesson.usecase'
import { GetLiveLessonsUseCase } from '../domain/use-cases/get-live-lessons.usecase'
import { RemoveFromCartUseCase } from '../domain/use-cases/remove-from-cart.usecase'
import { CourseService } from '../services/course.service'

const getCoursesUseCase = new GetAllCoursesUseCase(graphQLClient)
const getCourseDetailsUseCase = new GetCourseUseCase(graphQLClient)
const getLessonUseCase = new GetLessonUseCase(graphQLClient)
const getLiveLessonsUseCase = new GetLiveLessonsUseCase(graphQLClient)
const getCategoriesUseCase = new GetCategoriesUseCase(graphQLClient)
const getCartUseCase = new GetCartUseCase(graphQLClient)
const addToCartUseCase = new AddToCartUseCase(graphQLClient)
const removeFromCartUseCase = new RemoveFromCartUseCase(graphQLClient)
const buyCartUseCase = new BuyCartUseCase(graphQLClient)
const enrollInCourseUseCase = new EnrollInCourseUseCase(graphQLClient)
const addReviewUseCase = new AddReviewUseCase(graphQLClient)

export const courseService = new CourseService(
  getCoursesUseCase,
  getCourseDetailsUseCase,
  getLessonUseCase,
  getLiveLessonsUseCase,
  getCategoriesUseCase,
  enrollInCourseUseCase,
  getCartUseCase,
  addToCartUseCase,
  removeFromCartUseCase,
  buyCartUseCase,
  addReviewUseCase,
  cacheService,
)
