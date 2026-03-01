import { File } from 'src/modules/storage/domain/models/file.model'

export interface BecomeTeacherDto {
  firstName?: string
  lastName?: string
  emailName?: string
  avatar?: File
  description?: string
  website?: string
  linkedin?: string
  youtube?: string
  x?: string
}
