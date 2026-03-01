import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { AppendUrl } from 'src/core/infrastructure/interceptors/append-url.interceptor'
import { ID } from 'src/core/types/id'
import { UserType } from '../../user/infrastructure/graphql/types/user.type'
import { LoginUseCase } from '../domain/use-cases/login.usecase'
import { RefreshTokenUseCase } from '../domain/use-cases/refresh-token.usecase'
import { RegisterUseCase } from '../domain/use-cases/register.usecase'
import { UserDataUseCase } from '../domain/use-cases/user-data.usecase'
import { AuthResponseType } from '../infrastructure/graphql/types/auth.response.type'
import { LoginInput } from '../infrastructure/graphql/validation/login.input'
import { RegisterInput } from '../infrastructure/graphql/validation/register.input'

@Resolver()
export class AuthResolver {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly userDataUseCase: UserDataUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
  ) {}

  @UseAuthGuard([Role.USER, Role.TEACHER, Role.ADMIN])
  @AppendUrl('avatar')
  @Query(() => UserType, { nullable: true })
  userData(@CurrentUser() userId: ID) {
    return this.userDataUseCase.execute(userId)
  }

  @AppendUrl('user.avatar')
  @Mutation(() => AuthResponseType)
  login(@Args('userCredentials') userCredentials: LoginInput) {
    return this.loginUseCase.execute(userCredentials)
  }

  @AppendUrl('user.avatar')
  @Mutation(() => AuthResponseType)
  register(@Args('userData') userData: RegisterInput) {
    return this.registerUseCase.execute(userData)
  }

  @AppendUrl('user.avatar')
  @Mutation(() => AuthResponseType)
  refreshToken(@Args('refreshToken') refreshToken: string) {
    return this.refreshTokenUseCase.execute(refreshToken)
  }
}
