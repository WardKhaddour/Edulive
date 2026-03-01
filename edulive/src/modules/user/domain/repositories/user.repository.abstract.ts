import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { User } from '../models/user.model'

export abstract class UserRepository implements GenericRepository<User> {
  abstract findAll(filter?: Record<string, any> | undefined): Promise<User[]>

  abstract find(
    where: Record<string, any> | Record<string, any>[],
  ): Promise<User | null>

  abstract findById(id: ID): Promise<User | null>

  abstract add(record: Omit<User, 'id'>, ...additional: any[]): Promise<User>

  abstract update(
    id: ID,
    record: Partial<Omit<User, 'id'>>,
  ): Promise<User | null>

  abstract delete(id: ID): Promise<User | null>
}
