import { GraphQLClient } from '@/common/graphql/client'
import { ScheduleLiveLessonDto } from '../dtos/schedule-live-lesson.dto'
import { SCHEDULE_LIVE_LESSON } from '../mutations/schedule-live-lesson.mutation'

export interface IScheduleLiveLessonUseCase {
  execute(lesson: ScheduleLiveLessonDto): Promise<void>
}
export class ScheduleLiveLessonUseCase implements IScheduleLiveLessonUseCase {
  constructor(private readonly client: GraphQLClient) {}
  execute(lesson: ScheduleLiveLessonDto): Promise<void> {
    return this.client.authorize().request(SCHEDULE_LIVE_LESSON, lesson)
  }
}
