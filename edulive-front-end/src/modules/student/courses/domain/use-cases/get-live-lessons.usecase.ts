import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { LiveLessonResponseDto } from '../dtos/live-lesson-response.dto'
import { LIVE_LESSONS } from '../queries/live-lessons.query'

export interface IGetLiveLessonsUseCase {
  execute(lessonId: ID): Promise<LiveLessonResponseDto[]>
}

export class GetLiveLessonsUseCase implements IGetLiveLessonsUseCase {
  constructor(private readonly client: IGraphQLClient) {}

  async execute(courseId: ID): Promise<LiveLessonResponseDto[]> {
    if (!courseId) {
      return []
    }
    const res = await this.client
      .authorize()
      .request<{
        liveLessons: LiveLessonResponseDto[]
      }>(LIVE_LESSONS, { courseId })
    return res.liveLessons
  }
}
