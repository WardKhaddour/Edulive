import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Enrollment } from './infrastructure/entities/enrollment.entity'

import { AuthModule } from '../auth/auth.module'
import { CartModule } from '../cart/cart.module'
import { CourseModule } from '../course/course.module'
import { UserModule } from '../user/user.module'
import { EnrollmentRepository } from './domain/repositories/enrollment.repository.abstract'
import { EnrollInCourseUseCase } from './domain/use-cases/enroll-in-course.usecase'
import { EnrollmentRepositoryImpl } from './infrastructure/repositories/enrollment.repository'

import { PaymentModule } from '../payment/payment.module'
import { CartEnrollmentStrategy } from './domain/strategies/cart-enrollment.strategy'
import { CourseEnrollmentStrategy } from './domain/strategies/course-enrollment.strategy'
import { ReservationResolver } from './presentation/registration.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Enrollment]),
    AuthModule,
    UserModule,
    CartModule,
    CourseModule,
    PaymentModule,
  ],
  providers: [
    {
      provide: EnrollmentRepository,
      useClass: EnrollmentRepositoryImpl,
    },
    CourseEnrollmentStrategy,
    CartEnrollmentStrategy,
    EnrollInCourseUseCase,
    ReservationResolver,
  ],
  exports: [EnrollmentRepository],
})
export class EnrollmentModule {}
