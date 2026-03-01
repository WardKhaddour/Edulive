import { Injectable } from '@nestjs/common'
import { compare } from 'bcrypt'

@Injectable()
export class CompareHashesUseCase {
  execute(data: string | Buffer, hash: string): Promise<boolean> {
    return compare(data, hash)
  }
}
