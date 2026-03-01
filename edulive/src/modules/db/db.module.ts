import { Module } from '@nestjs/common'
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { EnvConfigModule } from '../env-config/env-config.module'

const getTypeOrmModuleOptions = (
  config: EnvConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.databaseHost,
  port: config.databasePort,
  username: config.databaseUser,
  password: config.databasePassword,
  database: config.databaseName,
  synchronize: config.databaseSynchronize,
  autoLoadEntities: true,
})

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [EnvConfigModule],
      inject: [EnvConfigService],
      useFactory: getTypeOrmModuleOptions,
    }),
  ],
})
export class DbModule {}
