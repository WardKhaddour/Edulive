import { Injectable, UnauthorizedException } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { CourseRepository } from 'src/modules/course/domain/repositories/course.repository.abstract'
import { LiveCourseDetailsRepository } from 'src/modules/course/domain/repositories/live-course-details.repository.abstract'
import { CourseSubscriptionService } from 'src/modules/subscription/domain/services/course-subscription.service.abstract'
import { CreateLiveLessonDto } from '../dtos/create-live-lesson.dto'
import { LiveLesson } from '../models/live-lesson.model'
import { LiveLessonRepository } from '../repositories/live-lesson.repository.abstract'

@Injectable()
export class CreateLiveLessonUseCase {
  constructor(
    private readonly liveLessonRepository: LiveLessonRepository,
    private readonly courseRepository: CourseRepository,
    private readonly liveCourseDetailsRepository: LiveCourseDetailsRepository,
    private readonly courseSubscriptionService: CourseSubscriptionService,
  ) {}

  async execute(
    liveLesson: CreateLiveLessonDto,
    userId: ID,
  ): Promise<LiveLesson> {
    const course = await this.courseRepository.findById(liveLesson.course)

    if (!course || !course.liveCourseDetails) {
      throw new NotFoundException()
    }
    if (course.authorId !== userId) {
      throw new UnauthorizedException()
    }

    this.courseSubscriptionService.notifyObservers(
      course.id,
      `New live lesson scheduled on ${course.name}`,
    )

    return this.liveLessonRepository.add({
      ...liveLesson,
      authorId: userId,
      liveCourse: course.liveCourseDetails,
    })
  }
}
