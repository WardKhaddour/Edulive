import { File } from '../models/file.model'

export interface IStorageService {
  uploadFile(file: File): Promise<string[]>
  getFileUrl(key: string): Promise<string>
  deleteFile(key: string): Promise<boolean>
}
