import { Injectable } from '@nestjs/common'
import { hash } from 'bcrypt'

@Injectable()
export class HashDataUseCase {
  private readonly rounds = 12
  execute(data: string | Buffer): Promise<string> {
    return hash(data, this.rounds)
  }
}
