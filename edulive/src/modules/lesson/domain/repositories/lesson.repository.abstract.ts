import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { Lesson } from '../models/lesson.model'
import { ID } from 'src/core/types/id'

export abstract class LessonRepository implements GenericRepository<Lesson> {
  abstract findAll(): Promise<Lesson[]>
  abstract findById(id: ID): Promise<Lesson | null>
  abstract find(where: Record<string, any>): Promise<Lesson | null>
  abstract add(record: Omit<Lesson, 'id' | 'order'>): Promise<Lesson>

  abstract update(
    id: ID,
    record: Partial<Omit<Lesson, 'id'>>,
    categoryIds?: string[],
  ): Promise<Lesson | null>
  abstract delete(id: ID): Promise<Lesson | null>
}
