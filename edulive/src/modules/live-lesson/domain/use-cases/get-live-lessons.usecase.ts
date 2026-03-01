import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { LiveLesson } from '../models/live-lesson.model'
import { LiveLessonRepository } from '../repositories/live-lesson.repository.abstract'

@Injectable()
export class GetLiveLessonsUseCase {
  constructor(private readonly liveLessonRepository: LiveLessonRepository) {}

  async execute(id: ID): Promise<LiveLesson[]> {
    const liveLessons = await this.liveLessonRepository.findAll({
      liveCourse: { id },
    })

    if (!liveLessons) {
      throw new NotFoundException()
    }
    return liveLessons
  }
}
