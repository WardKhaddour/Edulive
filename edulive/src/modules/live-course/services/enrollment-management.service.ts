import { Injectable } from '@nestjs/common'
import { Socket } from 'socket.io'
import { ID } from 'src/core/types/id'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { EnrollmentRepository } from 'src/modules/enrollment/domain/repositories/enrollment.repository.abstract'
import { LiveLessonRepository } from 'src/modules/live-lesson/domain/repositories/live-lesson.repository.abstract'
import { socketEvents } from '../constants/socket-events'

@Injectable()
export class EnrollmentValidationService {
  constructor(
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly courseRepository: CourseRepository,
    private readonly liveLessonRepository: LiveLessonRepository,
  ) {}

  async validateEnrollment(
    socket: Socket,
    userId: ID,
    lessonId: ID,
  ): Promise<boolean> {
    const liveLesson = await this.liveLessonRepository.findById(lessonId)

    const course = await this.courseRepository.find({
      liveCourseDetails: { id: liveLesson?.liveCourse?.id },
    })

    if (!course) {
      socket.emit(socketEvents.INVALID_COURSE)
      return false
    }
    const enrollment = await this.enrollmentRepository.find({
      course: { id: course?.id },
      user: { id: userId },
    })

    if (!enrollment && course.authorId !== userId) {
      socket.emit(socketEvents.UNAUTHORIZED)
      return false
    }

    if (course.type !== 'L') {
      socket.emit(socketEvents.INVALID_COURSE)
      return false
    }

    return true
  }
}
