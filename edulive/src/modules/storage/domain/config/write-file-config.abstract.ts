import { existsSync, mkdirSync } from 'fs'
import { v4 as uuid } from 'uuid'
import { StorageConfig } from './storage-config.abstract'

export abstract class WriteFileConfig extends StorageConfig {
  protected generateFileName(): string {
    return uuid()
  }

  protected ensureDirectoryExists(path: string) {
    if (!existsSync(path)) {
      mkdirSync(path, { recursive: true })
    }
  }
}
