import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/domain/models/user.model'
import { UserRepository } from '../../../user/domain/repositories/user.repository.abstract'

@Injectable()
export class AuthUserDataUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  execute(id: ID): Promise<User | null> {
    if (!id) {
      return Promise.resolve(null)
    }
    return this.userRepository.findById(id)
  }
}
