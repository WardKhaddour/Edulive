import { Injectable } from '@nestjs/common'
import {
  ForbiddenException,
  NotFoundException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { Course } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'
import { ID } from 'src/core/types/id'

@Injectable()
export class DraftCourseUseCase {
  constructor(private readonly courseRepository: CourseRepository) {}

  async execute(courseId: ID, userId: ID): Promise<Course | null> {
    const existingCourse = await this.courseRepository.findById(courseId)
    if (!existingCourse) {
      throw new NotFoundException()
    }

    if (existingCourse.authorId !== userId) {
      throw new ForbiddenException()
    }
    existingCourse.isDraft = !existingCourse.isDraft
    return this.courseRepository.update(courseId, existingCourse)
  }
}
