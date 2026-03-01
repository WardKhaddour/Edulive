import { Module } from '@nestjs/common'
import { JwtModule as NestJwtModule } from '@nestjs/jwt'
import { EnvConfigModule } from '../env-config/env-config.module'
import { JwtService } from './infrastructure/jwt.service'

@Module({
  imports: [EnvConfigModule, NestJwtModule.register({})],
  providers: [JwtService],
  exports: [JwtService],
})
export class JwtModule {}
