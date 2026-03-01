import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { ENROLL_IN_COURSE } from '../mutations/enroll-in-course.mutation'

export interface IEnrollInCourseUseCase {
  execute(courseId: ID): Promise<void>
}

export class EnrollInCourseUseCase implements IEnrollInCourseUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(courseId: ID): Promise<void> {
    await this.client.authorize().request(ENROLL_IN_COURSE, { courseId })
    return
  }
}
