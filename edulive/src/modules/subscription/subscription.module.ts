import { forwardRef, Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CourseModule } from '../course/course.module'
import { UserModule } from '../user/user.module'
import { CourseSubscriptionRepository } from './domain/repositories/course-subscription.repository.abstract'
import { TeacherSubscriptionRepository } from './domain/repositories/teacher-subscription.repository.abstract'
import { CourseSubscriptionService } from './domain/services/course-subscription.service.abstract'
import { TeacherSubscriptionService } from './domain/services/teacher-subscription.service.abstract'
import { ToggleSubscribeCourseUseCase } from './domain/use-cases/toggle-subscribe-course.usecase'
import { ToggleSubscribeTeacherUseCase } from './domain/use-cases/toggle-subscribe-teacher.usecase'
import { CourseSubscription } from './infrastructure/entities/course-subscription.entity'
import { TeacherSubscription } from './infrastructure/entities/teacher-subscription.entity'
import { SubscriptionResolver } from './infrastructure/presentation/subscription.resolver'
import { CourseSubscriptionRepositoryImpl } from './infrastructure/repositories/course-subscription.repository'
import { TeacherSubscriptionRepositoryImpl } from './infrastructure/repositories/teacher-subscription.repository'
import { CourseSubscriptionServiceImpl } from './infrastructure/services/course-subscription.service'
import { TeacherSubscriptionServiceImpl } from './infrastructure/services/teacher-subscription.service'

@Module({
  imports: [
    TypeOrmModule.forFeature([CourseSubscription, TeacherSubscription]),
    UserModule,
    forwardRef(() => CourseModule),
  ],

  providers: [
    {
      provide: TeacherSubscriptionRepository,
      useClass: TeacherSubscriptionRepositoryImpl,
    },
    {
      provide: CourseSubscriptionRepository,
      useClass: CourseSubscriptionRepositoryImpl,
    },
    {
      provide: TeacherSubscriptionService,
      useClass: TeacherSubscriptionServiceImpl,
    },
    {
      provide: CourseSubscriptionService,
      useClass: CourseSubscriptionServiceImpl,
    },
    ToggleSubscribeCourseUseCase,
    ToggleSubscribeTeacherUseCase,
    SubscriptionResolver,
  ],
  exports: [TeacherSubscriptionService, CourseSubscriptionService],
})
export class SubscriptionModule {}
