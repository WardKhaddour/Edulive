import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { BecomeTeacherDto } from '../dtos/become-teacher.dto'
import { UserRepository } from '../repositories/user.repository.abstract'

@Injectable()
export class BecomeTeacherUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly storageService: StorageService,
  ) {}
  async execute(id: ID, details: BecomeTeacherDto) {
    const user = await this.userRepository.findById(id)
    if (!user) {
      throw new NotFoundException()
    }
    let avatarPath: string[] = user.avatar
    if (details.avatar) {
      avatarPath = await this.storageService.uploadFile(details.avatar)
    }
    return this.userRepository.update(id, {
      ...details,
      avatar: avatarPath,
      isTeacher: true,
    })
  }
}
