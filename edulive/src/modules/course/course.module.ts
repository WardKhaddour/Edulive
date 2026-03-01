import { forwardRef, Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { CartModule } from '../cart/cart.module'
import { EnvConfigModule } from '../env-config/env-config.module'
import { StorageModule } from '../storage/storage.module'
import { SubscriptionModule } from '../subscription/subscription.module'
import { CourseRepository } from './domain/repositories/course.repository.abstract'
import { LiveCourseDetailsRepository } from './domain/repositories/live-course-details.repository.abstract'
import { RegularCourseDetailsRepository } from './domain/repositories/regular-course-details.repository.abstract'
import { CreateCourseUseCase } from './domain/use-cases/create-course.usecase'
import { DeleteCourseUseCase } from './domain/use-cases/delete-course.usecase'
import { DraftCourseUseCase } from './domain/use-cases/draft-course.usecase'
import { GetCourseUseCase } from './domain/use-cases/get-course.usecase'
import { GetCoursesUseCase } from './domain/use-cases/get-courses.usecase'
import { UpdateCourseUseCase } from './domain/use-cases/update-course.usecase'
import { Course } from './infrastructure/entities/course.entity'
import { LiveCourseDetails } from './infrastructure/entities/live-course-details.entity'
import { RegularCourseDetails } from './infrastructure/entities/regular-course-details.entity'
import { CourseRepositoryImpl } from './infrastructure/repositories/course.repository'
import { LiveCourseDetailsRepositoryImpl } from './infrastructure/repositories/live-course-details.repositpry'
import { RegularCourseDetailsRepositoryImpl } from './infrastructure/repositories/regular-course-details.repository'
import { CourseResolver } from './presentation/course.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Course, RegularCourseDetails, LiveCourseDetails]),
    AuthModule,
    StorageModule,
    EnvConfigModule,
    SubscriptionModule,
    forwardRef(() => CartModule),
  ],

  providers: [
    {
      provide: CourseRepository,
      useClass: CourseRepositoryImpl,
    },
    {
      provide: RegularCourseDetailsRepository,
      useClass: RegularCourseDetailsRepositoryImpl,
    },
    {
      provide: LiveCourseDetailsRepository,
      useClass: LiveCourseDetailsRepositoryImpl,
    },

    GetCoursesUseCase,
    GetCourseUseCase,
    CreateCourseUseCase,
    UpdateCourseUseCase,
    DraftCourseUseCase,
    DeleteCourseUseCase,
    CourseResolver,
  ],
  exports: [GetCourseUseCase, CourseRepository, LiveCourseDetailsRepository],
})
export class CourseModule {}
