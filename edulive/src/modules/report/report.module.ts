import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { UserModule } from '../user/user.module'
import { ReportRepository } from './domain/repositories/report.repository.abstract'
import { CreateReportUseCase } from './domain/usecases/create-report.usecase'
import { GetAllReportsUseCase } from './domain/usecases/get-all-reports.usecase'
import { GetReportsByCourseUseCase } from './domain/usecases/get-reports-by-course.usecase'
import { GetReportsByUserUseCase } from './domain/usecases/get-reports-by-user.usecase'
import { Report } from './infrastructure/entities/report.entity'
import { ReportRepositoryImpl } from './infrastructure/repositories/report.repository'
import { ReportResolver } from './presentation/report.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Report]),
    CourseModule,
    AuthModule,
    UserModule,
  ],
  providers: [
    {
      provide: ReportRepository,
      useClass: ReportRepositoryImpl,
    },
    CreateReportUseCase,
    GetReportsByUserUseCase,
    GetReportsByCourseUseCase,
    GetAllReportsUseCase,
    ReportResolver,
  ],
  exports: [ReportRepository, CreateReportUseCase],
})
export class ReportModule {}
