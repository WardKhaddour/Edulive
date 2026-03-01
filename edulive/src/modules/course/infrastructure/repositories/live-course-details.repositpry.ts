import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { LiveCourseDetails as LiveCourseDetailsModel } from '../../domain/models/live-course-details.model'
import { LiveCourseDetailsRepository } from '../../domain/repositories/live-course-details.repository.abstract'
import { LiveCourseDetails } from '../entities/live-course-details.entity'

export class LiveCourseDetailsRepositoryImpl extends LiveCourseDetailsRepository {
  constructor(
    @InjectRepository(LiveCourseDetails)
    private readonly liveCourseDetailsRepository: Repository<LiveCourseDetails>,
  ) {
    super()
  }
  findById(id: ID) {
    return this.liveCourseDetailsRepository.findOne({
      where: { id },
    })
  }
  add(details: Omit<LiveCourseDetailsModel, 'id'>) {
    const courseDetails = this.liveCourseDetailsRepository.create(details)
    return this.liveCourseDetailsRepository.save(courseDetails)
  }

  async update(
    id: ID,
    record: Partial<Omit<LiveCourseDetailsModel, 'id'>>,
  ): Promise<LiveCourseDetailsModel | null> {
    const courseToUpdate = await this.liveCourseDetailsRepository.preload({
      id,
      ...record,
    })
    if (!courseToUpdate) {
      throw new Error(`Course with ID ${id} not found`)
    }

    return this.liveCourseDetailsRepository.save(courseToUpdate)
  }
}
