import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Folder } from '../models/folder.model'

export abstract class FolderRepository implements GenericRepository<Folder> {
  abstract findAll(): Promise<Folder[]>
  abstract findById(id: ID): Promise<Folder | null>
  abstract find(where: Record<string, any>): Promise<Folder | null>
  abstract add(record: Omit<Folder, 'id' | 'order'>): Promise<Folder>

  abstract update(
    id: ID,
    record: Partial<Omit<Folder, 'id'>>,
    categoryIds?: string[],
  ): Promise<Folder | null>
  abstract delete(id: ID): Promise<Folder | null>
}
