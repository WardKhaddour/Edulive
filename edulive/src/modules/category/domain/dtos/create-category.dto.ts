import { File } from 'src/modules/storage/domain/models/file.model'

export interface CreateCategoryDto {
  name: string
  icon: File
}
