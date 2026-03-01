import { Injectable } from '@nestjs/common'
import { ConflictException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { HashService } from 'src/modules/hash/services/hash.service'
import { JwtService } from 'src/modules/jwt/infrastructure/jwt.service'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { RegisterUseCaseDto } from '../dtos/register.usecase.dto'
import { serializeUser } from '../serializers/auth-response.serializer'

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
    private readonly storageService: StorageService,
  ) {}
  async execute(userCredentials: RegisterUseCaseDto) {
    const { email, phoneNumber, password, avatar, firstName, lastName } =
      userCredentials
    const existingUser = await this.userRepository.find([
      { email },
      { phoneNumber },
    ])
    if (existingUser) {
      existingUser.email === email
      throw new ConflictException(
        `${existingUser.email === email ? 'Email' : 'Phone number'} already exists`,
      )
    }
    const hashedPasswordPromise = this.hashService.hash(password)
    let avatarPathPromise: Promise<string[]> = Promise.resolve([])
    if (avatar) {
      avatarPathPromise = this.storageService.uploadFile(avatar)
    }
    const [hashedPassword, avatarPath] = await Promise.all([
      hashedPasswordPromise,
      avatarPathPromise,
    ])

    const user = await this.userRepository.add({
      avatar: avatarPath,
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phoneNumber,
    })
    const { accessToken, refreshToken } = await this.jwtService.generateTokens({
      userId: user.id,
    })

    return { user: serializeUser(user), accessToken, refreshToken }
  }
}
