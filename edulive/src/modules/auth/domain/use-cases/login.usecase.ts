import { Injectable } from '@nestjs/common'
import { UnauthorizedException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { HashService } from 'src/modules/hash/services/hash.service'
import { JwtService } from 'src/modules/jwt/infrastructure/jwt.service'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { LoginUseCaseDto } from '../dtos/login.usecase.dto'
import { serializeUser } from '../serializers/auth-response.serializer'

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
  ) {}
  async execute({ identifier, password }: LoginUseCaseDto) {
    const user = await this.userRepository.find([
      { email: identifier },
      { phoneNumber: identifier },
    ])
    if (!user) {
      throw new UnauthorizedException('Invalid credentials')
    }
    const isCorrectPassword = await this.hashService.compare(
      password,
      user.password,
    )
    if (!isCorrectPassword) {
      throw new UnauthorizedException('Invalid credentials')
    }
    const { accessToken, refreshToken } = await this.jwtService.generateTokens({
      userId: user.id,
    })

    return { user: serializeUser(user), accessToken, refreshToken }
  }
}
