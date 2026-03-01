import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { User as UserModel } from '../../domain/models/user.model'
import { UserRepository } from '../../domain/repositories/user.repository.abstract'
import { User } from '../entities/user.entity'

@Injectable()
export class UserRepositoryImpl extends UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<UserModel>,
  ) {
    super()
  }

  findAll(): Promise<UserModel[]> {
    return this.userRepository.find()
  }

  findById(id: ID): Promise<UserModel | null> {
    if (!id) {
      return Promise.resolve(null)
    }
    return this.userRepository.findOne({ where: { id } })
  }

  find(
    where: Record<string, any> | Record<string, any>[],
  ): Promise<UserModel | null> {
    return this.userRepository.findOne({ where })
  }

  add(record: Omit<User, 'id'>): Promise<UserModel> {
    const user = this.userRepository.create(record)
    return this.userRepository.save(user)
  }
  async update(id: ID, record: Partial<Omit<User, 'id'>>): Promise<UserModel> {
    const userToUpdate = await this.userRepository.preload({
      id: id,
      ...record,
    })
    if (!userToUpdate) {
      throw new Error(`User with ID ${id} not found`)
    }
    return this.userRepository.save(userToUpdate)
  }

  async delete(id: ID): Promise<UserModel> {
    const userToDelete = await this.findById(id)
    if (!userToDelete) {
      throw new Error(`User with ID ${id} not found`)
    }
    await this.userRepository.remove(userToDelete)
    return userToDelete
  }
}
