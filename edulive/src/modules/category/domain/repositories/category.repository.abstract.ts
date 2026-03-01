import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Category } from '../models/category.model'

export abstract class CategoryRepository
  implements GenericRepository<Category>
{
  abstract findAll(
    filter?: Record<string, any> | undefined,
  ): Promise<Category[]>
  abstract findById(id: ID): Promise<Category | null>
  abstract find(where: Record<string, any>): Promise<Category | null>
  abstract add(
    record: Omit<Category, 'id'>,
    ...additional: any[]
  ): Promise<Category>
  abstract update(
    id: ID,
    record: Partial<Omit<Category, 'id'>>,
  ): Promise<Category | null>
  abstract delete(id: ID): Promise<Category | null>
}
