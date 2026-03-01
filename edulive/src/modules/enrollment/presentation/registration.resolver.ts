import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'

import { ID } from 'src/core/types/id'
import { EnrollInCourseUseCase } from '../domain/use-cases/enroll-in-course.usecase'
import { EnrollmentType } from '../infrastructure/graphql/types/enrollment.type'
import { RegisterInCourseInput } from '../infrastructure/graphql/validation/register-in-course.input'

@Resolver()
export class ReservationResolver {
  constructor(private readonly enrollInCourseUseCase: EnrollInCourseUseCase) {}

  @UseAuthGuard([Role.USER, Role.ADMIN, Role.TEACHER])
  @Mutation(() => [EnrollmentType])
  buyCart(
    @CurrentUser()
    userId: ID,
  ) {
    return this.enrollInCourseUseCase.execute(userId)
  }

  @UseAuthGuard([Role.USER, Role.ADMIN, Role.TEACHER])
  @Mutation(() => [EnrollmentType])
  enrollInCourse(
    @Args('course') course: RegisterInCourseInput,
    @CurrentUser()
    userId: ID,
  ) {
    return this.enrollInCourseUseCase.execute(userId, course.courseId)
  }
}
