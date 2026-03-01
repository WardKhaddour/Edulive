import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { AppendUrl } from 'src/core/infrastructure/interceptors/append-url.interceptor'
import { ExtractCourseDetails } from 'src/core/infrastructure/interceptors/extract-details.interceptor'
import { ID } from 'src/core/types/id'
import { CreateCourseUseCase } from '../domain/use-cases/create-course.usecase'
import { DeleteCourseUseCase } from '../domain/use-cases/delete-course.usecase'
import { DraftCourseUseCase } from '../domain/use-cases/draft-course.usecase'
import { GetCourseUseCase } from '../domain/use-cases/get-course.usecase'
import { GetCoursesUseCase } from '../domain/use-cases/get-courses.usecase'
import { UpdateCourseUseCase } from '../domain/use-cases/update-course.usecase'
import {
  CourseType,
  PopulatedCourseType,
} from '../infrastructure/graphql/types/course.type'
import { CourseIdInput } from '../infrastructure/graphql/validation/course-id.input'
import { CoursesFilter } from '../infrastructure/graphql/validation/courses-filter.input'
import { CreateCourseInput } from '../infrastructure/graphql/validation/create-course.input'
import { UpdateCourseInput } from '../infrastructure/graphql/validation/update-course.input'

@Resolver()
export class CourseResolver {
  constructor(
    private readonly getCoursesUseCase: GetCoursesUseCase,
    private readonly getCourseUseCase: GetCourseUseCase,
    private readonly createCourseUseCase: CreateCourseUseCase,
    private readonly updateCourseUseCase: UpdateCourseUseCase,
    private readonly deleteCourseUseCase: DeleteCourseUseCase,
    private readonly draftCourseUseCase: DraftCourseUseCase,
  ) {}

  @Query(() => [PopulatedCourseType])
  @AppendUrl('cover', 'intro', 'author.avatar', 'categories.icon')
  @ExtractCourseDetails()
  allCourses(
    @Args('filter', { nullable: true }) filter?: CoursesFilter,
    @CurrentUser() userId?: ID,
  ) {
    return this.getCoursesUseCase.execute(userId, filter)
  }

  @UseAuthGuard([Role.USER])
  @Query(() => [PopulatedCourseType])
  enrolledCourses(
    @CurrentUser()
    userId: ID,
  ) {
    return this.getCoursesUseCase.execute(userId, { enrolled: { userId } })
  }

  @Query(() => PopulatedCourseType)
  @AppendUrl('cover', 'intro', 'author.avatar', 'categories.icon')
  @ExtractCourseDetails()
  course(@Args('id') id: ID, @CurrentUser() userId?: ID) {
    return this.getCourseUseCase.execute(id, userId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => CourseType)
  @AppendUrl('cover', 'intro')
  async createCourse(
    @Args('course') course: CreateCourseInput,
    @CurrentUser() userId: ID,
  ) {
    return this.createCourseUseCase.execute(course, userId)
  }

  @UseAuthGuard(Role.TEACHER)
  @Mutation(() => CourseType)
  @AppendUrl('cover', 'intro')
  async updateCourse(
    @Args('course') course: UpdateCourseInput,
    @CurrentUser() userId: ID,
  ) {
    return this.updateCourseUseCase.execute(course.id, userId, course)
  }

  @UseAuthGuard(Role.TEACHER)
  @Mutation(() => Boolean)
  async deleteCourse(
    @Args('course') course: CourseIdInput,
    @CurrentUser() userId: ID,
  ) {
    await this.deleteCourseUseCase.execute(course.id, userId)
    return true
  }
  @UseAuthGuard(Role.TEACHER)
  @Mutation(() => CourseType)
  async draftCourse(
    @Args('course') course: CourseIdInput,
    @CurrentUser() userId: ID,
  ) {
    return this.draftCourseUseCase.execute(course.id, userId)
  }
}
