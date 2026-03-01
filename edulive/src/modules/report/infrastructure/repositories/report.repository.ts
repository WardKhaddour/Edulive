import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Report as ReportModel } from '../../domain/models/report.model'
import { ReportRepository } from '../../domain/repositories/report.repository.abstract'
import { Report } from '../entities/report.entity'

export class ReportRepositoryImpl extends ReportRepository {
  constructor(
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,
  ) {
    super()
  }

  findAll(filter?: Record<string, any>): Promise<ReportModel[]> {
    return this.reportRepository.find({
      where: filter,
      relations: { course: true, user: true },
    })
  }

  find(where: Record<string, any>): Promise<ReportModel | null> {
    return this.reportRepository.findOne({
      where,
      relations: { course: true, user: true },
    })
  }

  findById(id: ID): Promise<ReportModel | null> {
    return this.reportRepository.findOne({
      where: { id },
      relations: { course: true, user: true },
    })
  }

  async add(record: Omit<ReportModel, 'id'>) {
    const reportEntity = this.reportRepository.create(record)
    return this.reportRepository.save(reportEntity)
  }

  async update(
    id: ID,
    record: Partial<Omit<ReportModel, 'id'>>,
  ): Promise<ReportModel | null> {
    const reportToUpdate = await this.reportRepository.preload({
      id,
      ...record,
    })
    if (!reportToUpdate) {
      throw new Error(`Report with ID ${id} not found`)
    }
    return this.reportRepository.save(reportToUpdate)
  }

  async delete(id: ID): Promise<ReportModel | null> {
    const reportToDelete = await this.reportRepository.findOne({
      where: { id },
    })
    if (!reportToDelete) {
      throw new Error(`Report with ID ${id} not found`)
    }

    await this.reportRepository.remove(reportToDelete)
    return reportToDelete
  }
}
