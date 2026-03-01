import { Module } from '@nestjs/common'

import { EnvConfigModule } from '../env-config/env-config.module'
import { HashModule } from '../hash/hash.module'
import { JwtModule } from '../jwt/jwt.module'
import { StorageModule } from '../storage/storage.module'
import { UserModule } from '../user/user.module'
import { AuthUserDataUseCase } from './domain/use-cases/auth-user-data.usecase'
import { LoginUseCase } from './domain/use-cases/login.usecase'
import { RefreshTokenUseCase } from './domain/use-cases/refresh-token.usecase'
import { RegisterUseCase } from './domain/use-cases/register.usecase'
import { UserDataUseCase } from './domain/use-cases/user-data.usecase'
import { AuthResolver } from './presentation/auth.resolver'

@Module({
  imports: [UserModule, HashModule, EnvConfigModule, JwtModule, StorageModule],
  providers: [
    RegisterUseCase,
    LoginUseCase,
    UserDataUseCase,
    RefreshTokenUseCase,
    AuthUserDataUseCase,
    AuthResolver,
  ],
  exports: [AuthUserDataUseCase],
})
export class AuthModule {}
