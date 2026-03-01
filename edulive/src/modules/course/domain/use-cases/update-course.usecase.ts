import { Injectable } from '@nestjs/common'
import {
  ForbiddenException,
  NotFoundException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { UpdateCourseDto } from '../dtos/update-course.dto'
import { Course } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'

@Injectable()
export class UpdateCourseUseCase {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly storageService: StorageService,
  ) {}

  async execute(
    courseId: ID,
    userId: ID,
    course: UpdateCourseDto,
  ): Promise<Course | null> {
    const existingCourse = await this.courseRepository.findById(courseId)
    if (!existingCourse) {
      throw new NotFoundException()
    }

    if (existingCourse.authorId !== userId) {
      throw new ForbiddenException()
    }
    const { categories, cover, intro, ...rest } = course
    const coverPaths = cover
      ? await this.storageService.uploadFile(cover)
      : existingCourse.cover
    const introPaths = intro
      ? await this.storageService.uploadFile(intro)
      : existingCourse.intro
    return this.courseRepository.update(
      courseId,
      { ...rest, cover: coverPaths, intro: introPaths },
      categories,
    )
  }
}
