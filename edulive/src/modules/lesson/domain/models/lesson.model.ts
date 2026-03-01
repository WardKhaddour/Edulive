import { ID } from 'src/core/types/id'
import { Folder } from 'src/modules/folder/domain/models/folder.model'

export class Lesson {
  id: ID
  name: string
  type: string
  order: number
  length: number
  path: string[]
  authorId: ID
  folder: Folder
}
