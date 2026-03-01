import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { ReportRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class CreateReportUseCase {
  constructor(
    private readonly reportRepository: ReportRepository,
    private readonly courseRepository: CourseRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async execute(courseId: ID, userId: ID, message: string) {
    const [user, course] = await Promise.all([
      this.userRepository.findById(userId),
      this.courseRepository.findById(courseId),
    ])
    if (!user) {
      throw new UnauthorizedException()
    }
    if (!course) {
      throw new BadRequestException()
    }
    const existingReport = await this.reportRepository.find({
      user: { id: userId },
    })

    if (existingReport) {
      throw new ConflictException()
    }
    return this.reportRepository.add({
      user,
      course,
      message,
      createdAt: new Date(),
    })
  }
}
