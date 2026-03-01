import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { ReportRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class GetReportsByCourseUseCase {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly reportRepository: ReportRepository,
  ) {}

  async execute(userId: ID, courseId: ID) {
    const course = await this.courseRepository.findById(courseId)

    if (!course) {
      throw new BadRequestException()
    }
    if (course.authorId !== userId) {
      throw new UnauthorizedException()
    }
    return this.reportRepository.findAll({ courseId })
  }
}
