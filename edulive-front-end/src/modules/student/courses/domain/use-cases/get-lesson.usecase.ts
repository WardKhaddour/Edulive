import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { LessonResponseDto } from '../dtos/lesson-response.dto'
import { Lesson } from '../models/lesson.model'
import { LESSON } from '../queries/lesson.query'

export interface IGetLessonUseCase {
  execute(lessonId: ID): Promise<Lesson>
}

export class GetLessonUseCase implements IGetLessonUseCase {
  constructor(private readonly client: IGraphQLClient) {}

  async execute(lessonId: ID): Promise<Lesson> {
    const res = await this.client
      .authorize()
      .request<{ lesson: LessonResponseDto }>(LESSON, { id: lessonId })
    return res.lesson
  }
}
