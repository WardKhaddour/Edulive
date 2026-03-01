import { forwardRef, Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { StorageModule } from '../storage/storage.module'
import { UserRepository } from './domain/repositories/user.repository.abstract'
import { BecomeTeacherUseCase } from './domain/use-cases/become-teacher.usecase'
import { User } from './infrastructure/entities/user.entity'
import { UserRepositoryImpl } from './infrastructure/repositories/user.repository'
import { UserResolver } from './presentation/user.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    forwardRef(() => AuthModule),
    StorageModule,
  ],
  providers: [
    {
      provide: UserRepository,
      useClass: UserRepositoryImpl,
    },
    BecomeTeacherUseCase,
    UserResolver,
  ],
  exports: [UserRepository],
})
export class UserModule {}
