import { ID } from 'src/core/types/id'
import { File } from 'src/modules/storage/domain/models/file.model'

export interface CreateLessonDto {
  name: string
  type: string
  length: number
  folder: ID
  file: File
}
