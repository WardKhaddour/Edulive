import { Args, ID as GqlId, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { ID } from 'src/core/types/id'
import { CreateReportUseCase } from '../domain/usecases/create-report.usecase'
import { GetAllReportsUseCase } from '../domain/usecases/get-all-reports.usecase'
import { GetReportsByCourseUseCase } from '../domain/usecases/get-reports-by-course.usecase'
import { GetReportsByUserUseCase } from '../domain/usecases/get-reports-by-user.usecase'
import { ReportType } from '../infrastructure/graphql/types/report.type'
import { CreateReportInput } from '../infrastructure/graphql/validation/create-report.input'

@Resolver()
export class ReportResolver {
  constructor(
    private readonly createReportUseCase: CreateReportUseCase,
    private readonly getReportsByUserUseCase: GetReportsByUserUseCase,
    private readonly getReportsByCourseUseCase: GetReportsByCourseUseCase,
    private readonly getAllReportsUseCase: GetAllReportsUseCase,
  ) {}

  @UseAuthGuard([Role.USER])
  @Mutation(() => ReportType)
  async createReport(
    @Args('report') report: CreateReportInput,
    @CurrentUser() userId: ID,
  ) {
    return this.createReportUseCase.execute(
      report.courseId,
      userId,
      report.message,
    )
  }

  @UseAuthGuard([Role.USER])
  @Query(() => [ReportType])
  async userReports(@CurrentUser() userId: ID) {
    return this.getReportsByUserUseCase.execute(userId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Query(() => [ReportType])
  async courseReports(
    @Args('courseId', { type: () => GqlId }) courseId: ID,
    @CurrentUser() userId: ID,
  ) {
    return this.getReportsByCourseUseCase.execute(userId, courseId)
  }

  @UseAuthGuard([Role.ADMIN])
  @Query(() => [ReportType])
  async allReports() {
    return this.getAllReportsUseCase.execute()
  }
}
