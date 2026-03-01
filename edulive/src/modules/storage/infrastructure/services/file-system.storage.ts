import { Injectable } from '@nestjs/common'
import { IStorageService } from '../../domain/adapters/storage.interface'
import { File } from '../../domain/models/file.model'
import { DeleteFileUseCase } from '../../domain/use-cases/delete-file.usecase'
import { GetFileUseCase } from '../../domain/use-cases/get-file.usecase'
import { UploadFileUseCase } from '../../domain/use-cases/upload-file.usecase'

@Injectable()
export class StorageService implements IStorageService {
  constructor(
    private uploadFileUseCase: UploadFileUseCase,
    private getFileUrlUseCase: GetFileUseCase,
    private deleteFileUseCase: DeleteFileUseCase,
  ) {}

  uploadFile(file: File): Promise<string[]> {
    return this.uploadFileUseCase.execute(file)
  }
  getFileUrl(key: string): Promise<string> {
    return this.getFileUrlUseCase.execute(key)
  }
  deleteFile(key: string): Promise<boolean> {
    return this.deleteFileUseCase.execute(key)
  }
}
