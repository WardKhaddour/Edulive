import { Injectable } from '@nestjs/common'
import { BadRequestException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { Role } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { TeacherSubscriptionRepository } from '../repositories/teacher-subscription.repository.abstract'

@Injectable()
export class ToggleSubscribeTeacherUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly teacherSubscriptionRepository: TeacherSubscriptionRepository,
  ) {}

  async execute(studentId: string, teacherId: string) {
    const [student, teacher] = await Promise.all([
      this.userRepository.findById(studentId),
      this.userRepository.findById(teacherId),
    ])

    if (
      !student ||
      !teacher ||
      student.role !== Role.USER ||
      !teacher.isTeacher
    ) {
      throw new BadRequestException()
    }

    const subscription = await this.teacherSubscriptionRepository.findOne(
      student.id,
      teacher.id,
    )
    if (subscription) {
      return this.teacherSubscriptionRepository.delete(subscription.id)
    }
    return this.teacherSubscriptionRepository.add({
      observer: student,
      subject: teacher,
    })
  }
}
