import {
  Injectable,
  NotFoundException,
  UnsupportedMediaTypeException,
} from '@nestjs/common'
import { createReadStream, existsSync } from 'fs'
import { join } from 'path'
import { EnvConfigService } from '../env-config/domain/adapters/env-config.abstract'

@Injectable()
export class ServeStaticService {
  private validateFileExtRegex = /\.(ts|mpd|m3u8|mp4|jpeg)$/
  constructor(private envConfig: EnvConfigService) {}

  getImage(key: string) {
    const uploadsPath = this.envConfig.uploadsPath

    const videoPath = join(process.cwd(), uploadsPath, key)
    if (!existsSync(videoPath)) {
      throw new NotFoundException()
    }
    if (!this.validateFileExtRegex.test(videoPath)) {
      throw new UnsupportedMediaTypeException()
    }

    return createReadStream(videoPath)
  }
}
