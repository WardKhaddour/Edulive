import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { Request } from 'express'
import { AuthUserDataUseCase } from 'src/modules/auth/domain/use-cases/auth-user-data.usecase'

import { User } from 'src/modules/user/domain/models/user.model'

@Injectable()
export abstract class Guard implements CanActivate {
  constructor(private readonly userDataUseCase: AuthUserDataUseCase) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const gqlContext = GqlExecutionContext.create(context)
    const { req } = gqlContext.getContext<{ req: Request }>()

    const userId = req.userId || null
    const tokenIat = req.tokenIat

    if (!userId) {
      return false
    }

    const user = await this.userDataUseCase.execute(userId)
    if (
      user?.passwordChangedAt &&
      tokenIat &&
      user.passwordChangedAt < new Date(tokenIat)
    ) {
      return false
    }
    if (!user) {
      return false
    }
    return this.validate(user)
  }

  protected abstract validate(user: User): boolean
}
