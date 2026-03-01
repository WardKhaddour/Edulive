import { Injectable } from '@nestjs/common'
import { BadRequestException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { Role } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { CourseSubscriptionRepository } from '../repositories/course-subscription.repository.abstract'

@Injectable()
export class ToggleSubscribeCourseUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly courseRepository: CourseRepository,
    private readonly courseSubscriptionRepository: CourseSubscriptionRepository,
  ) {}

  async execute(studentId: string, courseId: string) {
    const [student, course] = await Promise.all([
      this.userRepository.findById(studentId),
      this.courseRepository.findById(courseId),
    ])

    if (!student || !course || student.role !== Role.USER) {
      throw new BadRequestException()
    }

    const subscription = await this.courseSubscriptionRepository.findOne(
      student.id,
      course.id,
    )
    if (subscription) {
      return this.courseSubscriptionRepository.delete(subscription.id)
    }
    return this.courseSubscriptionRepository.add({
      observer: student,
      subject: course,
    })
  }
}
