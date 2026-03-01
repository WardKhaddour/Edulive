import { CanActivate, Injectable } from '@nestjs/common'
import { Observable } from 'rxjs'
import { AuthUserDataUseCase } from 'src/modules/auth/domain/use-cases/auth-user-data.usecase'
import { JwtService } from 'src/modules/jwt/infrastructure/jwt.service'

@Injectable()
export class WsGuard implements CanActivate {
  constructor(
    private readonly userDataUseCase: AuthUserDataUseCase,
    private readonly jwtService: JwtService,
  ) {}

  canActivate(
    context: any,
  ): boolean | any | Promise<boolean | any> | Observable<boolean | any> {
    const bearerToken =
      context.args[0].handshake.headers?.authorization?.split(' ')?.[1]

    if (!bearerToken) {
      return false
    }

    return new Promise(async (resolve, reject) => {
      try {
        const decodedToken =
          await this.jwtService.verifyAccessToken(bearerToken)
        const { userId, iat } = decodedToken
        const user = await this.userDataUseCase.execute(userId)

        if (!user) {
          return reject(false)
        }

        if (
          user?.passwordChangedAt &&
          iat &&
          user.passwordChangedAt < new Date(iat)
        ) {
          return reject(false)
        }

        context.switchToWs().getClient().userId = user.id
        resolve(true)
      } catch (err) {
        reject(false)
      }
    })
  }
}
