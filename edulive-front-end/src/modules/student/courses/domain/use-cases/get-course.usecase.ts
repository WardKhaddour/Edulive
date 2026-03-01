import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { CourseDetailsResponseDto } from '../dtos/course-details-response.dto'
import { CourseDetails } from '../models/course-details.model'
import { COURSE_DETAILS } from '../queries/course-details.query'

export interface IGetCourseUseCase {
  execute(courseId: ID): Promise<CourseDetails>
}

export class GetCourseUseCase implements IGetCourseUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(courseId: ID): Promise<CourseDetails> {
    const res = await this.client
      .authorize()
      .request<{ course: CourseDetailsResponseDto }>(COURSE_DETAILS, {
        courseId,
      })

    return res.course
  }
}
