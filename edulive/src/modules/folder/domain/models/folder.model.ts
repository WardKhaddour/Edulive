import { ID } from 'src/core/types/id'
import { RegularCourseDetails } from 'src/modules/course/domain/models/regular-course-details.model'

export class Folder {
  id: ID
  name: string
  order: number
  authorId: ID
  regularCourseDetails: RegularCourseDetails
}
