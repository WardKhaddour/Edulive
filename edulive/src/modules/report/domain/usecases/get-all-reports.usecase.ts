import { Injectable } from '@nestjs/common'
import { ReportRepository } from '../repositories/report.repository.abstract'

@Injectable()
export class GetAllReportsUseCase {
  constructor(private readonly reportRepository: ReportRepository) {}

  async execute() {
    return this.reportRepository.findAll()
  }
}
