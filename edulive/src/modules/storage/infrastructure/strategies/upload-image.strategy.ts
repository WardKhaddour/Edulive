import {
  BadRequestException,
  Injectable,
  UnsupportedMediaTypeException,
} from '@nestjs/common'
import Jimp from 'jimp'
import * as path from 'path'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { Readable } from 'stream'
import { IUploadStrategy } from '../../domain/adapters/upload-strategy.interface'
import { WriteFileConfig } from '../../domain/config/write-file-config.abstract'
import { File } from '../../domain/models/file.model'

@Injectable()
export class UploadImageStrategy
  extends WriteFileConfig
  implements IUploadStrategy
{
  constructor(envConfigService: EnvConfigService) {
    super(envConfigService)
  }

  async upload(file: File): Promise<string[]> {
    if (!file.buffer && !file.readStream && !file.createReadStream) {
      throw new BadRequestException('No file buffer or read stream provided.')
    }

    const image = await this.readImage(file)
    if (!image) {
      throw new UnsupportedMediaTypeException(
        'The provided file is not a supported image type.',
      )
    }

    const fileName = `${this.generateFileName()}.jpeg`
    const filePath = path.join(this.uploadPath, fileName)
    await this.writeImage(image, filePath)

    return [fileName]
  }

  private async readImage(file: File): Promise<Jimp | undefined> {
    try {
      if (file.buffer) {
        return await Jimp.read(file.buffer)
      } else if (file.readStream) {
        const imageBuffer = await this.streamToBuffer(file.readStream)
        return await Jimp.read(imageBuffer)
      } else if (file.createReadStream) {
        const imageBuffer = await this.streamToBuffer(file.createReadStream())
        return await Jimp.read(imageBuffer)
      }
    } catch (error) {
      console.error('Error reading image:', error)
      return
    }
  }

  private async writeImage(image: Jimp, filePath: string): Promise<void> {
    this.ensureDirectoryExists(this.uploadPath)
    await image.quality(60).resize(500, Jimp.AUTO).writeAsync(filePath)
  }

  private streamToBuffer(stream: Readable): Promise<Buffer> {
    const chunks: Buffer[] = []
    return new Promise((resolve, reject) => {
      stream
        .on('data', chunk => chunks.push(chunk))
        .on('end', () => resolve(Buffer.concat(chunks)))
        .on('error', error => reject(error))
    })
  }
}
