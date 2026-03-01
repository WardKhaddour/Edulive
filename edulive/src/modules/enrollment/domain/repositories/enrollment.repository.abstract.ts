import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { Enrollment } from '../models/enrollment.model'
import { ID } from 'src/core/types/id'

export abstract class EnrollmentRepository
  implements GenericRepository<Enrollment>
{
  abstract findAll(
    filter?: Record<string, any> | undefined,
  ): Promise<Enrollment[]>
  abstract findById(id: ID): Promise<Enrollment | null>
  abstract find(where: Record<string, any>): Promise<Enrollment | null>
  abstract add(
    record: Omit<Enrollment, 'id'>,
    ...additional: any[]
  ): Promise<Enrollment>
  abstract update(
    id: ID,
    record: Partial<Omit<Enrollment, 'id'>>,
  ): Promise<Enrollment | null>
  abstract delete(id: ID): Promise<Enrollment | null>
}
