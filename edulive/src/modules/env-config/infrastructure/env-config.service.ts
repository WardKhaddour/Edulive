import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'

@Injectable()
export class EnvConfigServiceImpl extends EnvConfigService {
  constructor(private readonly configService: ConfigService) {
    super()
  }

  get databaseName(): string {
    return this.configService.get<string>('DB_NAME')!
  }
  get databaseHost(): string {
    return this.configService.get<string>('DB_HOST')!
  }
  get databasePort(): number {
    return parseInt(this.configService.get<string>('DB_PORT')!)
  }
  get databaseUser(): string {
    return this.configService.get<string>('DB_USERNAME')!
  }
  get databasePassword(): string {
    return this.configService.get<string>('DB_PASSWORD')!
  }
  get databaseSynchronize(): boolean {
    return Boolean(this.configService.get<boolean>('DB_SYNCH')!)
  }

  get jwtSecret(): string {
    return this.configService.get<string>('JWT_SECRET')!
  }
  get jwtRefreshSecret(): string {
    return this.configService.get<string>('JWT_REFRESH_SECRET')!
  }
  get jwtExpirationTime(): number {
    return this.configService.get<number>('JWT_EXPIRATION')!
  }
  get jwtRefreshExpirationTime(): number {
    return this.configService.get<number>('JWT_REFRESH_EXPIRATION')!
  }

  get uploadsPath(): string {
    return this.configService.get<string>('UPLOAD_PATH')!
  }

  get filesBaseUrl(): string {
    return this.configService.get<string>('FILES_BASE_URL')!
  }

  get stripeApiKey(): string {
    return this.configService.get<string>('STRIPE_API_KEY')!
  }
}
