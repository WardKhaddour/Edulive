import { ICacheService } from '@/common/services/cache.service'
import { IAddReviewUseCase } from '../domain/use-cases/add-review.usecase'
import { IAddToCartUseCase } from '../domain/use-cases/add-to-cart.usecase'
import { IBuyCartUseCase } from '../domain/use-cases/buy-cart.usecase'
import { IEnrollInCourseUseCase } from '../domain/use-cases/enroll-in-course.usecase'
import { IGetCartUseCase } from '../domain/use-cases/get-cart.usecase'
import { IGetCategoriesUseCase } from '../domain/use-cases/get-categories.usecase'
import { IGetCourseUseCase } from '../domain/use-cases/get-course.usecase'
import { IGetAllCoursesUseCase } from '../domain/use-cases/get-courses.usecase'
import { IGetLessonUseCase } from '../domain/use-cases/get-lesson.usecase'
import { IGetLiveLessonsUseCase } from '../domain/use-cases/get-live-lessons.usecase'
import { IRemoveFromCartUseCase } from '../domain/use-cases/remove-from-cart.usecase'
import { useAddReview } from '../frameworks/hooks/use-add-review'
import { useAddToCart } from '../frameworks/hooks/use-add-to-cart'
import { useBuyCart } from '../frameworks/hooks/use-buy-cart'
import { useCart } from '../frameworks/hooks/use-cart'
import { useCategories } from '../frameworks/hooks/use-categories'
import { useCourseDetails } from '../frameworks/hooks/use-course-details'
import { useCourses } from '../frameworks/hooks/use-courses'
import { useEnrollInCourse } from '../frameworks/hooks/use-enroll-in-course'
import { useLesson } from '../frameworks/hooks/use-lesson'
import { useLiveLessons } from '../frameworks/hooks/use-live-lessons'
import { useRemoveFromCart } from '../frameworks/hooks/use-remove-from-cart'

export class CourseService {
  constructor(
    private readonly getAllCoursesUseCase: IGetAllCoursesUseCase,
    private readonly getCourseUseCase: IGetCourseUseCase,
    private readonly getLessonUseCase: IGetLessonUseCase,
    private readonly getLiveLessonsUseCase: IGetLiveLessonsUseCase,
    private readonly getCategoriesUseCase: IGetCategoriesUseCase,
    private readonly enrollInCourseUseCase: IEnrollInCourseUseCase,
    private readonly getCartUseCase: IGetCartUseCase,
    private readonly addToCartUseCase: IAddToCartUseCase,
    private readonly removeFromCartUseCase: IRemoveFromCartUseCase,
    private readonly buyCartUseCase: IBuyCartUseCase,
    private readonly addReviewUseCase: IAddReviewUseCase,
    private readonly cacheService: () => ICacheService,
  ) {}

  courses = (args?: Parameters<typeof useCourses>[1]) =>
    useCourses(this.getAllCoursesUseCase, args)

  courseDetails = (args: Parameters<typeof useCourseDetails>[1]) =>
    useCourseDetails(this.getCourseUseCase, args)

  lesson = (args: Parameters<typeof useLesson>[1]) =>
    useLesson(this.getLessonUseCase, args)

  liveLessons = (args: Parameters<typeof useLiveLessons>[1]) =>
    useLiveLessons(this.getLiveLessonsUseCase, args)

  categories = () => useCategories(this.getCategoriesUseCase)

  cart = () => useCart(this.getCartUseCase)

  addToCart = () => useAddToCart(this.addToCartUseCase, this.cacheService)

  removeFromCart = () =>
    useRemoveFromCart(this.removeFromCartUseCase, this.cacheService)

  buyCart = () => useBuyCart(this.buyCartUseCase, this.cacheService)

  enrollInCourse = () =>
    useEnrollInCourse(this.enrollInCourseUseCase, this.cacheService)

  addReview = () => useAddReview(this.addReviewUseCase, this.cacheService)
}
