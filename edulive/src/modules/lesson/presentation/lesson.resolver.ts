import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { AppendUrl } from 'src/core/infrastructure/interceptors/append-url.interceptor'
import { ID } from 'src/core/types/id'
import { CreateLessonUseCase } from '../domain/use-cases/create-lesson.usecase'
import { DeleteLessonUseCase } from '../domain/use-cases/delete-lesson.usecase'
import { GetLessonUseCase } from '../domain/use-cases/get-lesson.usecase'
import { LessonType } from '../infrastructure/graphql/types/lesson.type'
import { CreateLessonInput } from '../infrastructure/graphql/validation/create-lesson.input'
import { DeleteLessonInput } from '../infrastructure/graphql/validation/delete-lesson.input'

@Resolver()
export class LessonResolver {
  constructor(
    private readonly getLessonUseCase: GetLessonUseCase,
    private readonly createLessonUseCase: CreateLessonUseCase,
    private readonly deleteLessonUseCase: DeleteLessonUseCase,
  ) {}
  @UseAuthGuard([Role.USER])
  @Query(() => LessonType)
  @AppendUrl('path')
  async lesson(@Args('lessonId') lessonId: ID) {
    return this.getLessonUseCase.execute(lessonId)
  }

  @UseAuthGuard([Role.TEACHER])
  @AppendUrl('path')
  @Mutation(() => LessonType)
  async createLesson(
    @Args('lesson') lesson: CreateLessonInput,
    @CurrentUser() userId: ID,
  ) {
    return this.createLessonUseCase.execute(
      { ...lesson, type: lesson.file.mimetype, length: 1 },
      userId,
    )
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => Boolean)
  async deleteLesson(
    @Args('lesson') lesson: DeleteLessonInput,
    @CurrentUser() userId: ID,
  ) {
    await this.deleteLessonUseCase.execute(lesson.id, userId)

    return true
  }
}
