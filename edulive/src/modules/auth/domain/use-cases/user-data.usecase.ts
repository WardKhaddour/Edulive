import { Injectable } from '@nestjs/common'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'

import { serializeUser } from '../serializers/auth-response.serializer'
import { ID } from 'src/core/types/id'

@Injectable()
export class UserDataUseCase {
  constructor(private readonly userRepository: UserRepository) {}
  async execute(id: ID) {
    const user = await this.userRepository.findById(id)
    if (!user) {
      return null
    }
    return serializeUser(user)
  }
}
