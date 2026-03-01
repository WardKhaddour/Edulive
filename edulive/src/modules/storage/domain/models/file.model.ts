import { Readable } from 'stream'

export class File {
  originalname: string
  buffer?: Buffer
  encoding: string
  mimetype: string
  readStream?: Readable
  createReadStream?: () => Readable
}
