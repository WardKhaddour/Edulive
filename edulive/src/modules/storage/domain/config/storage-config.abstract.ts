import * as path from 'path'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'

export abstract class StorageConfig {
  protected uploadPath: string

  constructor(protected envConfigService: EnvConfigService) {
    this.uploadPath = path.join(process.cwd(), envConfigService.uploadsPath)
  }
}
