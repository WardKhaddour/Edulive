import { Injectable } from '@nestjs/common'
import {
  ForbiddenException,
  NotFoundException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { Course } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'

@Injectable()
export class DeleteCourseUseCase {
  constructor(private readonly courseRepository: CourseRepository) {}

  async execute(courseId: ID, userId: ID): Promise<Course | null> {
    const existingCourse = await this.courseRepository.findById(courseId)
    if (!existingCourse) {
      throw new NotFoundException()
    }

    if (existingCourse.authorId !== userId) {
      throw new ForbiddenException()
    }
    return this.courseRepository.delete(courseId)
  }
}
