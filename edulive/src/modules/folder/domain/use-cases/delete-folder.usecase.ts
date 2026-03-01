import { Injectable } from '@nestjs/common'
import {
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { Folder } from '../models/folder.model'
import { FolderRepository } from '../repositories/folder.repository.abstract'
import { ID } from 'src/core/types/id'

@Injectable()
export class DeleteFolderUseCase {
  constructor(private readonly folderRepository: FolderRepository) {}

  async execute(folderId: ID, userId: ID): Promise<Folder | null> {
    const existingFolder = await this.folderRepository.findById(folderId)
    if (!existingFolder) {
      throw new NotFoundException()
    }
    if (existingFolder.authorId !== userId) {
      throw new UnauthorizedException()
    }
    return this.folderRepository.delete(folderId)
  }
}
