import { GraphQLClient } from '@/common/graphql/client'
import { CreateLessonDto } from '../dtos/create-lesson.dto'
import { CREATE_LESSON } from '../mutations/create-lesson.mutations'

export interface ICreateLessonUseCase {
  execute(lesson: CreateLessonDto): Promise<void>
}
export class CreateLessonUseCase implements ICreateLessonUseCase {
  constructor(private readonly client: GraphQLClient) {}
  execute(lesson: CreateLessonDto): Promise<void> {
    return this.client.authorize().request(CREATE_LESSON, lesson)
  }
}
