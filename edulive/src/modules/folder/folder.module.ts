import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { EnvConfigModule } from '../env-config/env-config.module'
import { StorageModule } from '../storage/storage.module'
import { FolderRepository } from './domain/repositories/folder.repository.abstract'
import { CreateFolderUseCase } from './domain/use-cases/create-folder.usecase'
import { DeleteFolderUseCase } from './domain/use-cases/delete-folder.usecase'
import { GetFolderUseCase } from './domain/use-cases/get-folder.usecase'
import { UpdateFolderUseCase } from './domain/use-cases/update-folder.usecase'
import { Folder } from './infrastructure/entities/folder.entity'
import { FolderRepositoryImpl } from './infrastructure/repositories/folder.repository'
import { FolderResolver } from './presentation/folder.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Folder]),
    AuthModule,
    StorageModule,
    EnvConfigModule,
    CourseModule,
  ],

  providers: [
    {
      provide: FolderRepository,
      useClass: FolderRepositoryImpl,
    },

    GetFolderUseCase,
    CreateFolderUseCase,
    UpdateFolderUseCase,
    DeleteFolderUseCase,
    FolderResolver,
  ],
  exports: [GetFolderUseCase],
})
export class FolderModule {}
