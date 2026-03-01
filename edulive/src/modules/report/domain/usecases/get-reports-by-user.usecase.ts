import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { ReportRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class GetReportsByUserUseCase {
  constructor(private readonly reportRepository: ReportRepository) {}

  async execute(userId: ID) {
    return this.reportRepository.findAll({ userId })
  }
}
