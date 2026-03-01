import { ID } from 'src/core/types/id'
import { LiveCourseDetails } from '../models/live-course-details.model'

export abstract class LiveCourseDetailsRepository {
  abstract findById(id: ID): Promise<LiveCourseDetails | null>
  abstract add(
    details: Omit<LiveCourseDetails, 'id'>,
  ): Promise<LiveCourseDetails>
  abstract update(
    id: ID,
    record: Partial<Omit<LiveCourseDetails, 'id'>>,
  ): Promise<LiveCourseDetails | null>
}
