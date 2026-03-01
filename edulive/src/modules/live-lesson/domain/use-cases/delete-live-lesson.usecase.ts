import { Injectable } from '@nestjs/common'
import {
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { LiveLesson } from '../models/live-lesson.model'
import { LiveLessonRepository } from '../repositories/live-lesson.repository.abstract'

@Injectable()
export class DeleteLiveLessonUseCase {
  constructor(private readonly liveLessonRepository: LiveLessonRepository) {}

  async execute(liveLessonId: ID, userId: ID): Promise<LiveLesson | null> {
    const existingLiveLesson =
      await this.liveLessonRepository.findById(liveLessonId)
    if (!existingLiveLesson) {
      throw new NotFoundException()
    }
    if (existingLiveLesson.authorId !== userId) {
      throw new UnauthorizedException()
    }
    return this.liveLessonRepository.delete(liveLessonId)
  }
}
