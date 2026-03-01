import { Injectable } from '@nestjs/common'
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { GetCourseUseCase } from 'src/modules/course/domain/use-cases/get-course.usecase'
import { CreateFolderDto } from '../dtos/create-folder.dto'
import { Folder } from '../models/folder.model'
import { FolderRepository } from '../repositories/folder.repository.abstract'

@Injectable()
export class CreateFolderUseCase {
  constructor(
    private readonly folderRepository: FolderRepository,
    private readonly getCourseUseCase: GetCourseUseCase,
  ) {}

  async execute(folder: CreateFolderDto, userId: ID): Promise<Folder> {
    const course = await this.getCourseUseCase.execute(folder.course)
    if (!course) {
      throw new NotFoundException()
    }
    if (!course.regularCourseDetails) {
      throw new BadRequestException()
    }
    if (course.authorId !== userId) {
      throw new UnauthorizedException()
    }
    return this.folderRepository.add({
      name: folder.name,
      regularCourseDetails: course.regularCourseDetails,
      authorId: userId,
    })
  }
}
