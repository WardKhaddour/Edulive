import { Inject, Injectable } from '@nestjs/common'
import { IUploadStrategy } from '../adapters/upload-strategy.interface'
import { File } from '../models/file.model'

@Injectable()
export class UploadFileUseCase {
  private strategy: IUploadStrategy

  constructor(
    @Inject('UploadFileStrategy') private uploadFileStrategy: IUploadStrategy,
    @Inject('UploadVideoStrategy') private uploadVideoStrategy: IUploadStrategy,
    @Inject('UploadImageStrategy') private uploadImageStrategy: IUploadStrategy,
  ) {}

  async execute(file: File | Promise<File>): Promise<string[]> {
    const f = await file
    if (f.mimetype.includes('video/')) {
      this.setStrategy(this.uploadVideoStrategy)
    } else if (f.mimetype.includes('image/')) {
      this.setStrategy(this.uploadImageStrategy)
    } else {
      this.setStrategy(this.uploadFileStrategy)
    }

    return this.strategy.upload(f)
  }

  private setStrategy(strategy: IUploadStrategy) {
    this.strategy = strategy
  }
}
