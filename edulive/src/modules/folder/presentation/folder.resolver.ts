import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { AppendUrl } from 'src/core/infrastructure/interceptors/append-url.interceptor'
import { ID } from 'src/core/types/id'
import { CreateFolderUseCase } from '../domain/use-cases/create-folder.usecase'
import { DeleteFolderUseCase } from '../domain/use-cases/delete-folder.usecase'
import { GetFolderUseCase } from '../domain/use-cases/get-folder.usecase'
import { UpdateFolderUseCase } from '../domain/use-cases/update-folder.usecase'
import { FolderType } from '../infrastructure/graphql/types/folder.type'
import { CreateFolderInput } from '../infrastructure/graphql/validation/create-folder.input'
import { DeleteFolderInput } from '../infrastructure/graphql/validation/delete-folder.input'
import { UpdateFolderInput } from '../infrastructure/graphql/validation/update-folder.input'

@Resolver()
export class FolderResolver {
  constructor(
    private readonly getFolderUseCase: GetFolderUseCase,
    private readonly createFolderUseCase: CreateFolderUseCase,
    private readonly updateFolderUseCase: UpdateFolderUseCase,
    private readonly deleteFolderUseCase: DeleteFolderUseCase,
  ) {}

  @Query(() => FolderType)
  @AppendUrl('lessons.path')
  async folder(@Args('folderId') folderId: ID) {
    return this.getFolderUseCase.execute(folderId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => FolderType)
  async createFolder(
    @Args('folder') folder: CreateFolderInput,
    @CurrentUser() userId: ID,
  ) {
    return this.createFolderUseCase.execute(folder, userId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => FolderType)
  async updateFolder(
    @Args('folder') folder: UpdateFolderInput,
    @CurrentUser() userId: ID,
  ) {
    return this.updateFolderUseCase.execute(folder, userId)
  }

  @UseAuthGuard([Role.TEACHER])
  @Mutation(() => Boolean)
  async deleteFolder(
    @Args('folder') folder: DeleteFolderInput,
    @CurrentUser() userId: ID,
  ) {
    await this.deleteFolderUseCase.execute(folder.id, userId)

    return true
  }
}
