import { Injectable } from '@nestjs/common'
import {
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { Lesson } from '../models/lesson.model'
import { LessonRepository } from '../repositories/lesson.repository.abstract'

@Injectable()
export class DeleteLessonUseCase {
  constructor(
    private readonly lessonRepository: LessonRepository,
    private readonly storageService: StorageService,
  ) {}

  async execute(lessonId: ID, userId: ID): Promise<Lesson | null> {
    const existingLesson = await this.lessonRepository.findById(lessonId)
    if (!existingLesson) {
      throw new NotFoundException()
    }
    if (existingLesson.authorId !== userId) {
      throw new UnauthorizedException()
    }
    await this.storageService.deleteFile(existingLesson.path?.[0])
    return this.lessonRepository.delete(lessonId)
  }
}
