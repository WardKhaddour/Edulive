import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { SubscriptionModule } from '../subscription/subscription.module'
import { LiveLessonRepository } from './domain/repositories/live-lesson.repository.abstract'
import { CreateLiveLessonUseCase } from './domain/use-cases/create-live-lesson.usecase'
import { DeleteLiveLessonUseCase } from './domain/use-cases/delete-live-lesson.usecase'
import { GetLiveLessonUseCase } from './domain/use-cases/get-live-lesson.usecase'
import { GetLiveLessonsUseCase } from './domain/use-cases/get-live-lessons.usecase'
import { LiveLesson } from './infrastructure/entities/live-lesson.entity'
import { LiveLessonRepositoryImpl } from './infrastructure/repositories/live-lesson.repository'
import { LiveLessonResolver } from './presentation/live-lesson.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([LiveLesson]),
    CourseModule,
    AuthModule,
    SubscriptionModule,
  ],

  providers: [
    {
      provide: LiveLessonRepository,
      useClass: LiveLessonRepositoryImpl,
    },

    GetLiveLessonsUseCase,
    GetLiveLessonUseCase,
    CreateLiveLessonUseCase,
    DeleteLiveLessonUseCase,
    LiveLessonResolver,
  ],
  exports: [LiveLessonRepository],
})
export class LiveLessonModule {}
