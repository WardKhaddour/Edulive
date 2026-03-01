import { File } from 'src/modules/storage/domain/models/file.model'

export interface CreateCourseDto {
  name: string
  price: number
  cover: File
  description: string
  categories: string[]
  intro?: File
  options?: {
    capacity: number
  }
}
