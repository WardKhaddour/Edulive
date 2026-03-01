import { Injectable } from '@nestjs/common'

import { UnauthorizedException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { JwtService } from 'src/modules/jwt/infrastructure/jwt.service'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { serializeUser } from '../serializers/auth-response.serializer'

@Injectable()
export class RefreshTokenUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}
  async execute(token: string) {
    const { userId, accessToken, refreshToken } =
      await this.jwtService.refreshAccessToken(token)

    const user = await this.userRepository.findById(userId)
    if (!user) {
      throw new UnauthorizedException()
    }
    return { user: serializeUser(user), accessToken, refreshToken }
  }
}
