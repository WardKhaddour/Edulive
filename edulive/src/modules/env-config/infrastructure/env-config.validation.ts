import { plainToClass } from 'class-transformer'
import {
  IsBooleanString,
  IsEnum,
  IsNumber,
  IsString,
  validateSync,
} from 'class-validator'

enum Env {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

class EnvVariables {
  @IsEnum(Env)
  NODE_ENV: Env

  @IsString()
  DB_HOST: string

  @IsNumber()
  DB_PORT: number

  @IsString()
  DB_USERNAME: string

  @IsString()
  DB_PASSWORD: string

  @IsString()
  DB_NAME: string

  @IsBooleanString()
  DB_SYNCH: string

  @IsString()
  JWT_SECRET: string

  @IsString()
  JWT_REFRESH_SECRET: string

  @IsNumber()
  JWT_EXPIRATION: number

  @IsNumber()
  JWT_REFRESH_EXPIRATION: number

  @IsString()
  UPLOAD_PATH: string

  @IsString()
  FILES_BASE_URL: string

  @IsString()
  STRIPE_API_KEY: string
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToClass(EnvVariables, config, {
    enableImplicitConversion: true,
  })
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  })

  if (errors.length > 0) {
    throw new Error(errors.toString())
  }
  return validatedConfig
}
