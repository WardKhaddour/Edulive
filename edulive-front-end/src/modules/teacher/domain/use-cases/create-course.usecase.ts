import { GraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { CreateCourseDto } from '../dtos/create-course.dto'
import { CREATE_COURSE } from '../mutations/create-course.mutation'

export interface ICreateCourseUseCase {
  execute(createCourseDto: CreateCourseDto): Promise<string>
}
export class CreateCourseUseCase implements ICreateCourseUseCase {
  constructor(private readonly client: GraphQLClient) {}

  async execute(createCourseDto: CreateCourseDto): Promise<string> {
    const res = await this.client
      .authorize()
      .request<{ createCourse: { id: ID } }>(CREATE_COURSE, createCourseDto)
    return res.createCourse.id
  }
}
