import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { ID } from 'src/core/types/id'
import { CreateLiveLessonUseCase } from '../domain/use-cases/create-live-lesson.usecase'
import { DeleteLiveLessonUseCase } from '../domain/use-cases/delete-live-lesson.usecase'
import { GetLiveLessonUseCase } from '../domain/use-cases/get-live-lesson.usecase'
import { GetLiveLessonsUseCase } from '../domain/use-cases/get-live-lessons.usecase'
import { LiveLessonType } from '../infrastructure/graphql/types/live-lesson.type'
import { CreateLiveLessonInput } from '../infrastructure/graphql/validation/create-live-lesson.input'
import { DeleteLiveLessonInput } from '../infrastructure/graphql/validation/delete-live-lesson.input'

@Resolver()
export class LiveLessonResolver {
  constructor(
    private readonly getLiveLessonsUseCase: GetLiveLessonsUseCase,
    private readonly getLiveLessonUseCase: GetLiveLessonUseCase,
    private readonly createLiveLessonUseCase: CreateLiveLessonUseCase,
    private readonly deleteLiveLessonUseCase: DeleteLiveLessonUseCase,
  ) {}
  @UseAuthGuard([Role.USER, Role.TEACHER])
  @Query(() => [LiveLessonType])
  async liveLessons(@Args('courseId') courseId: ID) {
    return this.getLiveLessonsUseCase.execute(courseId)
  }
  @UseAuthGuard([Role.USER, Role.TEACHER])
  @Query(() => LiveLessonType)
  async liveLesson(@Args('liveLessonId') liveLessonId: ID) {
    return this.getLiveLessonUseCase.execute(liveLessonId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => LiveLessonType)
  async createLiveLesson(
    @Args('liveLesson') liveLesson: CreateLiveLessonInput,
    @CurrentUser() userId: ID,
  ) {
    return this.createLiveLessonUseCase.execute(liveLesson, userId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => Boolean)
  async deleteLiveLesson(
    @Args('liveLesson') liveLesson: DeleteLiveLessonInput,
    @CurrentUser() userId: ID,
  ) {
    await this.deleteLiveLessonUseCase.execute(liveLesson.id, userId)

    return true
  }
}
