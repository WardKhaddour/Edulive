import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { CourseResponseDto } from '../dtos/course-response.dto'
import { Course } from '../models/course.model'
import { ALL_COURSES } from '../queries/all-courses.query'

export interface IGetAllCoursesUseCase {
  execute({
    categoryId,
    authorId,
    search,
  }: {
    categoryId?: ID
    authorId?: ID
    search?: string
  }): Promise<Course[]>
}

export class GetAllCoursesUseCase implements IGetAllCoursesUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute({
    categoryId,
    authorId,
    search,
  }: {
    categoryId?: ID
    authorId?: ID
    search?: string
  }): Promise<Course[]> {
    const res = await this.client
      .authorize()
      .request<{ allCourses: CourseResponseDto[] }>(ALL_COURSES, {
        categoryId,
        authorId,
        search,
      })

    return res.allCourses
  }
}
