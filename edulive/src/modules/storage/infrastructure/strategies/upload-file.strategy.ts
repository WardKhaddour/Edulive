import { Injectable } from '@nestjs/common'
import { WriteStream, createWriteStream } from 'fs'
import * as fs from 'fs/promises'
import * as path from 'path'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { Readable } from 'stream'
import { IUploadStrategy } from '../../domain/adapters/upload-strategy.interface'
import { WriteFileConfig } from '../../domain/config/write-file-config.abstract'
import { File } from '../../domain/models/file.model'

@Injectable()
export class UploadFileStrategy
  extends WriteFileConfig
  implements IUploadStrategy
{
  constructor(envConfigService: EnvConfigService) {
    super(envConfigService)
  }

  async upload(file: File) {
    const fileExtension = path.extname(file.originalname)
    const fileName = `${this.generateFileName()}${fileExtension}`

    this.ensureDirectoryExists(this.uploadPath)

    const filePath = path.join(this.uploadPath, fileName)

    if (file.buffer) {
      await fs.writeFile(filePath, file.buffer)
    } else if (file.readStream) {
      await this.writeStreamToFile(file.readStream, filePath)
    } else {
      throw new Error('Unsupported file type. Must provide a buffer or stream.')
    }

    return [fileName]
  }

  private async writeStreamToFile(
    stream: Readable,
    filePath: string,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const writeStream: WriteStream = createWriteStream(filePath)
      stream.pipe(writeStream)

      writeStream.on('finish', resolve)
      writeStream.on('error', reject)
    })
  }
}
