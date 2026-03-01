import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { join } from 'path'
import { EnvConfigService } from './domain/adapters/env-config.abstract'
import { EnvConfigServiceImpl } from './infrastructure/env-config.service'
import { validate } from './infrastructure/env-config.validation'

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: join('env', `.env.${process.env.NODE_ENV}`),
      isGlobal: true,
      validate,
    }),
  ],
  providers: [
    {
      provide: EnvConfigService,
      useClass: EnvConfigServiceImpl,
    },
  ],
  exports: [EnvConfigService],
})
export class EnvConfigModule {}
