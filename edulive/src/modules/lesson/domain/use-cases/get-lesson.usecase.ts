import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { Lesson } from '../models/lesson.model'
import { LessonRepository } from '../repositories/lesson.repository.abstract'
import { ID } from 'src/core/types/id'

@Injectable()
export class GetLessonUseCase {
  constructor(private readonly lessonRepository: LessonRepository) {}

  async execute(id: ID): Promise<Lesson> {
    const lesson = await this.lessonRepository.findById(id)
    if (!lesson) {
      throw new NotFoundException()
    }
    return lesson
  }
}
