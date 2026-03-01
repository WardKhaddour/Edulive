import { Module } from '@nestjs/common'
import { EnvConfigModule } from '../env-config/env-config.module'
import { DeleteFileUseCase } from './domain/use-cases/delete-file.usecase'
import { GetFileUseCase } from './domain/use-cases/get-file.usecase'
import { UploadFileUseCase } from './domain/use-cases/upload-file.usecase'
import { StorageService } from './infrastructure/services/file-system.storage'
import { UploadFileStrategy } from './infrastructure/strategies/upload-file.strategy'
import { UploadImageStrategy } from './infrastructure/strategies/upload-image.strategy'
import { UploadVideoStrategy } from './infrastructure/strategies/upload-video.strategy'

@Module({
  imports: [EnvConfigModule],
  providers: [
    StorageService,
    UploadFileUseCase,
    GetFileUseCase,
    DeleteFileUseCase,
    {
      provide: 'UploadVideoStrategy',
      useClass: UploadVideoStrategy,
    },
    {
      provide: 'UploadFileStrategy',
      useClass: UploadFileStrategy,
    },
    {
      provide: 'UploadImageStrategy',
      useClass: UploadImageStrategy,
    },
  ],
  exports: [StorageService],
})
export class StorageModule {}
