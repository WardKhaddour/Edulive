import { Injectable } from '@nestjs/common'
import { IHashService } from '../domain/adapters/hash.interface'
import { CompareHashesUseCase } from '../domain/usecases/compare-hashes.usecase'
import { HashDataUseCase } from '../domain/usecases/hash-data.usecase'

@Injectable()
export class HashService implements IHashService {
  constructor(
    private readonly hashDataUseCase: HashDataUseCase,
    private readonly compareHashesUseCase: CompareHashesUseCase,
  ) {}

  hash(data: string | Buffer): Promise<string> {
    return this.hashDataUseCase.execute(data)
  }

  compare(data: string | Buffer, hash: string): Promise<boolean> {
    return this.compareHashesUseCase.execute(data, hash)
  }
}
