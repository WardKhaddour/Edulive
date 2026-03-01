import { IGraphQLClient } from '@/common/graphql/client'
import { CategoryResponseDto } from '../dtos/category-response.dto'
import { Category } from '../models/category.model'
import { CATEGORIES } from '../queries/categories.query'

export interface IGetCategoriesUseCase {
  execute(): Promise<Category[]>
}

export class GetCategoriesUseCase implements IGetCategoriesUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(): Promise<Category[]> {
    const res = await this.client
      .authorize()
      .request<{ categories: CategoryResponseDto[] }>(CATEGORIES)

    return res.categories
  }
}
