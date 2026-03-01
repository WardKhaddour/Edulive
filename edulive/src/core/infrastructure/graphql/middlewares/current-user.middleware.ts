import { Injectable, NestMiddleware } from '@nestjs/common'
import { NextFunction, Request, Response } from 'express'
import { JwtService } from 'src/modules/jwt/infrastructure/jwt.service'

@Injectable()
export class CurrentUserMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    if (
      !req.headers.authorization ||
      req.headers.authorization.split(' ')[0] !== 'Bearer'
    ) {
      return next()
    }

    const token = req.headers.authorization.split(' ')[1]
    try {
      const decodedToken = await this.jwtService.verifyAccessToken(token)
      const { userId, iat } = decodedToken
      req.userId = userId
      req.tokenIat = iat
    } catch (err) {
      return next()
    }
    next()
  }
}
