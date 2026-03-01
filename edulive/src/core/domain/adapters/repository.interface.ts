import { ID } from 'src/core/types/id'

export interface GenericRepository<T> {
  findAll(filter?: Record<string, any>): Promise<T[]>
  findById(id: ID): Promise<T | null>
  find(where: Record<string, any>): Promise<T | null>
  add(record: Omit<T, 'id'>, ...additional: any[]): Promise<T>
  update(id: ID, record: Partial<Omit<T, 'id'>>): Promise<T | null>
  delete(id: ID): Promise<T | null>
}
