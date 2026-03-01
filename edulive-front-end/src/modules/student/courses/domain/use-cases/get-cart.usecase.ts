import { IGraphQLClient } from '@/common/graphql/client'
import { CourseDetailsResponseDto } from '../dtos/course-details-response.dto'
import { Course } from '../models/course.model'
import { CART } from '../queries/cart.query'

export interface IGetCartUseCase {
  execute(): Promise<Course[]>
}

export class GetCartUseCase implements IGetCartUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(): Promise<Course[]> {
    const res = await this.client
      .authorize()
      .request<{ cart: { courses: CourseDetailsResponseDto[] } }>(CART)

    return res.cart.courses
  }
}
