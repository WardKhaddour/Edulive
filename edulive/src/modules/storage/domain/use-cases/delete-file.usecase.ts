import { Injectable } from '@nestjs/common'
import * as fs from 'fs/promises'
import * as path from 'path'
import { InternalServerErrorException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { StorageConfig } from '../config/storage-config.abstract'

@Injectable()
export class DeleteFileUseCase extends StorageConfig {
  constructor(envConfigService: EnvConfigService) {
    super(envConfigService)
  }

  async execute(key: string): Promise<boolean> {
    const name = key.split('.')[0]

    try {
      this.deleteAllMatches(name)
      return true
    } catch (err) {
      return false
    }
  }

  private async deleteAllMatches(filename: string) {
    try {
      const regex = new RegExp(`^${filename}`)
      const files = await fs.readdir(this.envConfigService.uploadsPath)
      files.forEach(file => {
        if (regex.test(file)) {
          fs.unlink(path.join(this.envConfigService.uploadsPath, file))
        }
      })
    } catch (err) {
      throw new InternalServerErrorException()
    }
  }
}
