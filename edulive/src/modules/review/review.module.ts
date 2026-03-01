import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { EnrollmentModule } from '../enrollment/enrollment.module'
import { UserModule } from '../user/user.module'
import { ReviewRepository } from './domain/repositories/report.repository.abstract'
import { AddReviewUseCase } from './domain/usecases/add-review.usecase'
import { DeleteReviewUseCase } from './domain/usecases/delete-review.usecase'
import { GetReviewsUseCase } from './domain/usecases/get-reviews.usecase'
import { UpdateReviewUseCase } from './domain/usecases/update-review.usecase'
import { Review } from './infrastructure/entities/review.entity'
import { ReviewRepositoryImpl } from './infrastructure/repositories/review.repository'
import { ReviewResolver } from './presentation/review.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Review]),
    CourseModule,
    UserModule,
    AuthModule,
    EnrollmentModule,
  ],
  providers: [
    {
      provide: ReviewRepository,
      useClass: ReviewRepositoryImpl,
    },
    AddReviewUseCase,
    GetReviewsUseCase,
    UpdateReviewUseCase,
    DeleteReviewUseCase,

    ReviewResolver,
  ],
})
export class ReviewModule {}
