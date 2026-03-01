import { File } from '../models/file.model'

export interface IUploadStrategy {
  upload(file: File): Promise<string[]>
}
