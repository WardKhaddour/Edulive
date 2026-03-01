import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { Folder } from '../models/folder.model'
import { FolderRepository } from '../repositories/folder.repository.abstract'

@Injectable()
export class GetFolderUseCase {
  constructor(private readonly folderRepository: FolderRepository) {}

  async execute(id: ID): Promise<Folder> {
    const folder = await this.folderRepository.findById(id)
    if (!folder) {
      throw new NotFoundException()
    }
    return folder
  }
}
