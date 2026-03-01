import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { ToggleSubscribeCourseUseCase } from '../../domain/use-cases/toggle-subscribe-course.usecase'
import { ToggleSubscribeTeacherUseCase } from '../../domain/use-cases/toggle-subscribe-teacher.usecase'
import { SubscriptionInput } from '../graphql/validation/subscription.input'

@Resolver()
export class SubscriptionResolver {
  constructor(
    private readonly toggleSubscribeCourseUseCase: ToggleSubscribeCourseUseCase,
    private readonly toggleSubscribeTeacherUseCase: ToggleSubscribeTeacherUseCase,
  ) {}

  @Mutation(() => Boolean)
  async toggleSubscribeCourse(
    @Args('data') { observerId, subjectId }: SubscriptionInput,
  ) {
    const res = this.toggleSubscribeCourseUseCase.execute(observerId, subjectId)
    return Boolean(res)
  }
  @Mutation(() => Boolean)
  async toggleSubscribeTeacher(
    @Args('data') { observerId, subjectId }: SubscriptionInput,
  ) {
    const res = this.toggleSubscribeTeacherUseCase.execute(
      observerId,
      subjectId,
    )
    return Boolean(res)
  }
}
