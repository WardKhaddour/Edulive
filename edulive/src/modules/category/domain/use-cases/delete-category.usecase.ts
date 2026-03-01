import { Injectable, NotFoundException } from '@nestjs/common'

import { ID } from 'src/core/types/id'
import { Category } from '../models/category.model'
import { CategoryRepository } from '../repositories/category.repository.abstract'

@Injectable()
export class DeleteCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(id: ID): Promise<Category | null> {
    const existingCategory = await this.categoryRepository.findById(id)
    if (!existingCategory) {
      throw new NotFoundException(`Category with ID ${id} not found`)
    }
    await this.categoryRepository.delete(id)
    return existingCategory
  }
}
