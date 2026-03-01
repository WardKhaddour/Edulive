import { Controller, Get, Param, Res } from '@nestjs/common'
import { Response } from 'express'
import { ServeStaticService } from './serve-static.service'

@Controller('')
export class ServeStaticController {
  constructor(private serveStaticService: ServeStaticService) {}
  @Get(':key')
  getVideoStream(@Param('key') key: string, @Res() res: Response) {
    const stream = this.serveStaticService.getImage(key)
    stream.pipe(res)
  }
}
