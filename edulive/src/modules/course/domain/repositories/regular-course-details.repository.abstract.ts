import { RegularCourseDetails } from '../models/regular-course-details.model'

export abstract class RegularCourseDetailsRepository {
  abstract add(
    details: Omit<RegularCourseDetails, 'id'>,
  ): Promise<RegularCourseDetails>
}
