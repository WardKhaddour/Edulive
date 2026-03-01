import { ID } from 'src/core/types/id'
import { Folder } from 'src/modules/folder/domain/models/folder.model'

export class RegularCourseDetails {
  id: ID
  folders: Folder[]
}
