import { File } from 'src/modules/storage/domain/models/file.model'

export interface UpdateCategoryDto {
  name?: string
  icon?: File
}
