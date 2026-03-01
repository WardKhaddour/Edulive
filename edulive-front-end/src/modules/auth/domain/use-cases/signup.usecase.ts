import { IGraphQLClient } from '@/common/graphql/client'
import { SignupResponseDto } from '../dtos/auth-response.dto'
import { SignupCredentialsDto } from '../dtos/signup-credentials.dto'
import { User } from '../models/user.model'
import { SIGNUP } from '../mutations/signup.mutation'

export interface ISignupUseCase {
  execute(
    signupCredentialsDto: SignupCredentialsDto,
  ): Promise<{ user: User; accessToken: string; refreshToken: string }>
}

export class SignupUseCase implements ISignupUseCase {
  constructor(private readonly client: IGraphQLClient) {}

  async execute(
    signupCredentialsDto: SignupCredentialsDto,
  ): Promise<{ user: User; accessToken: string; refreshToken: string }> {
    const res = await this.client.request<SignupResponseDto>(
      SIGNUP,
      signupCredentialsDto,
    )
    return res.register
  }
}
