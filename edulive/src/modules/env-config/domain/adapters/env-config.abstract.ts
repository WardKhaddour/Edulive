import { IDbConnection } from '../config/db-connection.interface'
import { IJwtConfig } from '../config/jwt.interface'
import { IStorageConfig } from '../config/storage.interface'
import { IStripeConfig } from '../config/stripe.interface'

export abstract class EnvConfigService
  implements IDbConnection, IJwtConfig, IStorageConfig, IStripeConfig
{
  abstract get databaseName(): string
  abstract get databaseHost(): string
  abstract get databasePort(): number
  abstract get databaseUser(): string
  abstract get databasePassword(): string
  abstract get databaseSynchronize(): boolean

  abstract get jwtSecret(): string
  abstract get jwtRefreshSecret(): string
  abstract get jwtExpirationTime(): number
  abstract get jwtRefreshExpirationTime(): number

  abstract get uploadsPath(): string
  abstract get filesBaseUrl(): string

  abstract get stripeApiKey(): string
}
