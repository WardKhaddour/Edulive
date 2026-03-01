import { IGraphQLClient } from '@/common/graphql/client'
import { LoginResponseDto } from '../dtos/auth-response.dto'
import { LoginCredentialsDto } from '../dtos/login-credentials.dto'
import { User } from '../models/user.model'
import { LOGIN } from '../mutations/login.mutation'

export interface ILoginUseCase {
  execute(
    loginCredentialsDto: LoginCredentialsDto,
  ): Promise<{ user: User; accessToken: string; refreshToken: string }>
}

export class LoginUseCase implements ILoginUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(
    loginCredentialsDto: LoginCredentialsDto,
  ): Promise<{ user: User; accessToken: string; refreshToken: string }> {
    const res = await this.client.request<LoginResponseDto>(
      LOGIN,
      loginCredentialsDto,
    )
    return res.login
  }
}
