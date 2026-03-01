import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Enrollment as EnrollmentModel } from '../../domain/models/enrollment.model'
import { EnrollmentRepository } from '../../domain/repositories/enrollment.repository.abstract'
import { Enrollment } from '../entities/enrollment.entity'

export class EnrollmentRepositoryImpl extends EnrollmentRepository {
  constructor(
    @InjectRepository(Enrollment)
    private readonly enrollmentRepository: Repository<Enrollment>,
  ) {
    super()
  }
  findAll(where: Record<string, any>): Promise<EnrollmentModel[]> {
    return this.enrollmentRepository.find({
      where,
      relations: {
        user: true,
        course: { author: true, categories: true },
      },
    })
  }
  findById(id: ID): Promise<EnrollmentModel | null> {
    return this.enrollmentRepository.findOne({
      where: { id },
      relations: {
        user: true,
        course: { author: true, categories: true },
      },
    })
  }
  find(where: Record<string, any>): Promise<EnrollmentModel | null> {
    return this.enrollmentRepository.findOne({
      where,
      relations: { user: true, course: true },
    })
  }
  add(record: Omit<EnrollmentModel, 'id'>): Promise<EnrollmentModel> {
    const enrollment = this.enrollmentRepository.create(record)
    return this.enrollmentRepository.save(enrollment)
  }
  async update(
    id: ID,
    record: Partial<Omit<EnrollmentModel, 'id'>>,
  ): Promise<EnrollmentModel | null> {
    const enrollmentToUpdate = await this.enrollmentRepository.preload({
      id,
      ...record,
    })
    if (!enrollmentToUpdate) {
      throw new Error(`Enrollment with ID ${id} not found`)
    }

    return this.enrollmentRepository.save(enrollmentToUpdate)
  }
  async delete(id: ID): Promise<EnrollmentModel | null> {
    const enrollmentToDelete = await this.enrollmentRepository.findOne({
      where: { id },
    })
    if (!enrollmentToDelete) {
      throw new Error(`Enrollment with ID ${id} not found`)
    }

    await this.enrollmentRepository.remove(enrollmentToDelete)
    return enrollmentToDelete
  }
}
