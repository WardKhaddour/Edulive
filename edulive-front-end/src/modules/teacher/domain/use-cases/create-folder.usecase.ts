import { GraphQLClient } from '@/common/graphql/client'
import { CreateFolderDto } from '../dtos/create-folder.dto'
import { CREATE_FOLDER } from '../mutations/create-folder.mutation'

export interface ICreateFolderUseCase {
  execute(folder: CreateFolderDto): Promise<void>
}
export class CreateFolderUseCase implements ICreateFolderUseCase {
  constructor(private readonly client: GraphQLClient) {}
  execute(folder: CreateFolderDto): Promise<void> {
    return this.client.authorize().request(CREATE_FOLDER, folder)
  }
}
