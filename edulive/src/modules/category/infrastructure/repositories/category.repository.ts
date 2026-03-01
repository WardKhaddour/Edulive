import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Category as CategoryModel } from '../../domain/models/category.model'

import { CategoryRepository } from '../../domain/repositories/category.repository.abstract'
import { Category } from '../entities/category.entity'
import { ID } from 'src/core/types/id'

export class CategoryRepositoryImpl extends CategoryRepository {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {
    super()
  }

  findAll(): Promise<CategoryModel[]> {
    return this.categoryRepository.find()
  }

  findById(id: ID): Promise<CategoryModel | null> {
    return this.categoryRepository.findOneBy({ id })
  }

  find(where: Record<string, any>): Promise<CategoryModel | null> {
    return this.categoryRepository.findOne({ where })
  }

  add(record: Omit<CategoryModel, 'id'>): Promise<CategoryModel> {
    const category = this.categoryRepository.create(record)
    return this.categoryRepository.save(category)
  }

  async update(
    id: ID,
    record: Partial<Omit<CategoryModel, 'id'>>,
  ): Promise<CategoryModel | null> {
    const categoryToUpdate = await this.categoryRepository.preload({
      id,
      ...record,
    })
    if (!categoryToUpdate) {
      throw new Error(`Category with ID ${id} not found`)
    }
    return this.categoryRepository.save(categoryToUpdate)
  }

  async delete(id: ID): Promise<CategoryModel | null> {
    const categoryToDelete = await this.categoryRepository.findOne({
      where: { id },
    })
    if (!categoryToDelete) {
      throw new Error(`Category with ID ${id} not found`)
    }

    await this.categoryRepository.remove(categoryToDelete)
    return categoryToDelete
  }
}
