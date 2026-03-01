import { Injectable } from '@nestjs/common'
import { existsSync } from 'fs'
import * as path from 'path'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import { StorageConfig } from '../config/storage-config.abstract'

@Injectable()
export class GetFileUseCase extends StorageConfig {
  constructor(envConfigService: EnvConfigService) {
    super(envConfigService)
  }

  execute(fileName: string): Promise<string> {
    const filePath = path.join(this.uploadPath, fileName)
    if (!existsSync(filePath)) {
      throw new NotFoundException()
    }
    return Promise.resolve(`${this.envConfigService.filesBaseUrl}/${fileName}`)
  }
}
