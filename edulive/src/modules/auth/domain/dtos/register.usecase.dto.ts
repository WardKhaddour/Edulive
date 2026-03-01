import { File } from 'src/modules/storage/domain/models/file.model'

export interface RegisterUseCaseDto {
  firstName: string
  lastName: string
  email: string
  password: string
  phoneNumber: string
  avatar?: File
}
