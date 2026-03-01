import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { LiveLesson } from '../models/live-lesson.model'
import { LiveLessonRepository } from '../repositories/live-lesson.repository.abstract'

@Injectable()
export class GetLiveLessonUseCase {
  constructor(private readonly liveLessonRepository: LiveLessonRepository) {}

  async execute(id: ID): Promise<LiveLesson> {
    const liveLesson = await this.liveLessonRepository.findById(id)
    if (!liveLesson) {
      throw new NotFoundException()
    }
    return liveLesson
  }
}
