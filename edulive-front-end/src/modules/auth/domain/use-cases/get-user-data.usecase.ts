import { IGraphQLClient } from '@/common/graphql/client'
import { UserDataResponseDto } from '../dtos/auth-response.dto'
import { User } from '../models/user.model'
import { USER_DATA } from '../queries/user-data.query'

export interface IGetUserDataUseCase {
  execute(): Promise<User>
}

export class GetUserDataUseCase implements IGetUserDataUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(): Promise<User> {
    const res = await this.client
      .authorize()
      .request<UserDataResponseDto>(USER_DATA)

    return res.userData
  }
}
