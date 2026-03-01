import { Injectable } from '@nestjs/common'

import { Category } from '../models/category.model'
import { CategoryRepository } from '../repositories/category.repository.abstract'

@Injectable()
export class GetCategoriesUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}
  execute(): Promise<Category[]> {
    return this.categoryRepository.findAll()
  }
}
