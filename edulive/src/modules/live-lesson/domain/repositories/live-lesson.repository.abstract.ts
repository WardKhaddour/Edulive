import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { LiveLesson } from '../models/live-lesson.model'

export abstract class LiveLessonRepository
  implements GenericRepository<LiveLesson>
{
  abstract findAll(where?: Record<string, any>): Promise<LiveLesson[]>
  abstract findById(id: ID): Promise<LiveLesson | null>
  abstract find(where: Record<string, any>): Promise<LiveLesson | null>
  abstract add(record: Omit<LiveLesson, 'id'>): Promise<LiveLesson>

  abstract update(
    id: ID,
    record: Partial<Omit<LiveLesson, 'id'>>,
    categoryIds?: string[],
  ): Promise<LiveLesson | null>
  abstract delete(id: ID): Promise<LiveLesson | null>
}
