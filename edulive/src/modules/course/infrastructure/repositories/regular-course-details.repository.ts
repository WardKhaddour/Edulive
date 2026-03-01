import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { RegularCourseDetails as RegularCourseDetailsModel } from '../../domain/models/regular-course-details.model'
import { RegularCourseDetailsRepository } from '../../domain/repositories/regular-course-details.repository.abstract'
import { RegularCourseDetails } from '../entities/regular-course-details.entity'

export class RegularCourseDetailsRepositoryImpl extends RegularCourseDetailsRepository {
  constructor(
    @InjectRepository(RegularCourseDetails)
    private readonly regularCourseDetailsRepository: Repository<RegularCourseDetails>,
  ) {
    super()
  }
  add(details: Omit<RegularCourseDetailsModel, 'id'>) {
    const courseDetails = this.regularCourseDetailsRepository.create(details)
    courseDetails.folders = []
    return this.regularCourseDetailsRepository.save(courseDetails)
  }
}
