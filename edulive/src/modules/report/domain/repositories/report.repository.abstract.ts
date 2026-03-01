import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Report } from '../models/report.model'

export abstract class ReportRepository implements GenericRepository<Report> {
  abstract findAll(filter?: Record<string, any> | undefined): Promise<Report[]>
  abstract findById(id: ID): Promise<Report | null>
  abstract find(where: Record<string, any>): Promise<Report | null>
  abstract add(
    record: Omit<Report, 'id'>,
    ...additional: any[]
  ): Promise<Report>
  abstract update(
    id: string,
    record: Partial<Omit<Report, 'id'>>,
  ): Promise<Report | null>
  abstract delete(id: string): Promise<Report | null>
}
