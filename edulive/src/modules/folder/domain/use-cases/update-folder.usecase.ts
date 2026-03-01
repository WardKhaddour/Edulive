import { Injectable } from '@nestjs/common'
import {
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { UpdateFolderDto } from '../dtos/update-folder.dto'
import { Folder } from '../models/folder.model'
import { FolderRepository } from '../repositories/folder.repository.abstract'

@Injectable()
export class UpdateFolderUseCase {
  constructor(private readonly folderRepository: FolderRepository) {}

  async execute(folder: UpdateFolderDto, userId: ID): Promise<Folder | null> {
    const existingFolder = await this.folderRepository.findById(folder.id)
    if (!existingFolder) {
      throw new NotFoundException()
    }
    if (existingFolder.authorId !== userId) {
      throw new UnauthorizedException()
    }
    return this.folderRepository.update(folder.id, {
      name: folder.name,
    })
  }
}
