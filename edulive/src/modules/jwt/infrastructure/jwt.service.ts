import { Injectable } from '@nestjs/common'
import { JwtService as NestJwtService } from '@nestjs/jwt'

import { UnauthorizedException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import {
  IJwtService,
  JwtVerificationPayload,
} from '../domain/adapters/jwt.service.interface'

@Injectable()
export class JwtService implements IJwtService {
  constructor(
    private readonly jwtService: NestJwtService,
    private readonly envConfigService: EnvConfigService,
  ) {}

  async generateTokens(data: { userId: ID }) {
    const accessToken = await this.jwtService.signAsync(data, {
      secret: this.envConfigService.jwtSecret,
      expiresIn: this.envConfigService.jwtExpirationTime,
    })
    const refreshToken = await this.jwtService.signAsync(data, {
      secret: this.envConfigService.jwtRefreshSecret,
      expiresIn: this.envConfigService.jwtRefreshExpirationTime,
    })
    return { accessToken, refreshToken }
  }

  async verifyAccessToken(
    accessToken: string,
  ): Promise<JwtVerificationPayload> {
    try {
      const payload = await this.jwtService.verifyAsync(accessToken, {
        secret: this.envConfigService.jwtSecret,
      })

      return payload
    } catch (err) {
      throw new UnauthorizedException()
    }
  }

  async refreshAccessToken(refreshToken: string) {
    try {
      const { userId } = await this.verifyRefreshToken(refreshToken)
      return { userId, ...(await this.generateTokens({ userId })) }
    } catch (err) {
      throw new UnauthorizedException()
    }
  }

  private async verifyRefreshToken(
    refreshToken: string,
  ): Promise<JwtVerificationPayload> {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.envConfigService.jwtRefreshSecret,
      })

      return payload
    } catch (err) {
      throw new UnauthorizedException()
    }
  }
}
