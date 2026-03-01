import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { TeacherSubscriptionService } from 'src/modules/subscription/domain/services/teacher-subscription.service.abstract'
import { CreateCourseDto } from '../dtos/create-course.dto'
import { Course, CourseType } from '../models/course.model'
import { CourseRepository } from '../repositories/course.repository.abstract'

@Injectable()
export class CreateCourseUseCase {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly storageService: StorageService,
    private readonly teacherSubscriptionService: TeacherSubscriptionService,
  ) {}

  async execute(course: CreateCourseDto, authorId: ID): Promise<Course> {
    const { categories, cover, intro, options, ...courseData } = course
    const [coverPaths, introPaths] = await Promise.all([
      this.storageService.uploadFile(cover),
      intro ? this.storageService.uploadFile(intro) : Promise.resolve([]),
    ])

    const createdCourse = await this.courseRepository.add(
      {
        ...courseData,
        cover: coverPaths,
        intro: introPaths,
        authorId,
        categories: [],
        enrollments: [],
        reports: [],
        type: options ? CourseType.LIVE : CourseType.REGULAR,
      },
      categories,
      options,
    )
    this.teacherSubscriptionService.notifyObservers(
      authorId,
      `${createdCourse.name} is now available by ${createdCourse.author.firstName + ' ' + createdCourse.author.lastName}`,
    )
    return createdCourse
  }
}
