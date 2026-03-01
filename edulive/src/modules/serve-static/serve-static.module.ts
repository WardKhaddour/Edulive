import { Module } from '@nestjs/common'
import { EnvConfigModule } from '../env-config/env-config.module'
import { ServeStaticController } from './serve-static.controller'
import { ServeStaticService } from './serve-static.service'

@Module({
  controllers: [ServeStaticController],
  imports: [EnvConfigModule],
  providers: [ServeStaticService],
})
export class ServeStaticModule {}
