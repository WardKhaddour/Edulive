import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { EnvConfigModule } from '../env-config/env-config.module'
import { FolderModule } from '../folder/folder.module'
import { StorageModule } from '../storage/storage.module'
import { SubscriptionModule } from '../subscription/subscription.module'
import { LessonRepository } from './domain/repositories/lesson.repository.abstract'
import { CreateLessonUseCase } from './domain/use-cases/create-lesson.usecase'
import { DeleteLessonUseCase } from './domain/use-cases/delete-lesson.usecase'
import { GetLessonUseCase } from './domain/use-cases/get-lesson.usecase'
import { Lesson } from './infrastructure/entities/lesson.entity'
import { LessonRepositoryImpl } from './infrastructure/repositories/lesson.repository'
import { LessonResolver } from './presentation/lesson.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Lesson]),
    AuthModule,
    StorageModule,
    EnvConfigModule,
    FolderModule,
    SubscriptionModule,
  ],

  providers: [
    {
      provide: LessonRepository,
      useClass: LessonRepositoryImpl,
    },

    GetLessonUseCase,
    CreateLessonUseCase,
    DeleteLessonUseCase,
    LessonResolver,
  ],
})
export class LessonModule {}
