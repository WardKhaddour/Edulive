import { ID } from '@/common/types/id.type'

export type CreateLessonDto = {
  name: string
  file: File
  folderId: ID
}
