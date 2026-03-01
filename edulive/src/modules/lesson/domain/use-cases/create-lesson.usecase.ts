import { Injectable } from '@nestjs/common'
import {
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { GetFolderUseCase } from 'src/modules/folder/domain/use-cases/get-folder.usecase'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { CourseSubscriptionService } from 'src/modules/subscription/domain/services/course-subscription.service.abstract'
import { CreateLessonDto } from '../dtos/create-lesson.dto'
import { Lesson } from '../models/lesson.model'
import { LessonRepository } from '../repositories/lesson.repository.abstract'

@Injectable()
export class CreateLessonUseCase {
  constructor(
    private readonly lessonRepository: LessonRepository,
    private readonly getFolderUseCase: GetFolderUseCase,
    private readonly storageService: StorageService,
    private readonly courseSubscriptionService: CourseSubscriptionService,
  ) {}

  async execute(lesson: CreateLessonDto, userId: ID): Promise<Lesson> {
    const folder = await this.getFolderUseCase.execute(lesson.folder)
    if (!folder) {
      throw new NotFoundException()
    }
    if (folder.authorId !== userId) {
      throw new UnauthorizedException()
    }
    const path = await this.storageService.uploadFile(lesson.file)

    this.courseSubscriptionService.notifyObservers(
      folder.regularCourseDetails.id,
      `New lesson on ${folder.name}`,
    )

    return this.lessonRepository.add({
      folder,
      length: lesson.length,
      name: lesson.name,
      type: lesson.type,
      path,
      authorId: userId,
    })
  }
}
