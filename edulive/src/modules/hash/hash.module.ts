import { Module } from '@nestjs/common'
import { CompareHashesUseCase } from './domain/usecases/compare-hashes.usecase'
import { HashDataUseCase } from './domain/usecases/hash-data.usecase'
import { HashService } from './services/hash.service'

@Module({
  providers: [HashDataUseCase, CompareHashesUseCase, HashService],
  exports: [HashService],
})
export class HashModule {}
