import { ICacheService } from '@/common/services/cache.service'
import { ITokenService } from '@/common/services/token.service'
import { IGetUserDataUseCase } from '../domain/use-cases/get-user-data.usecase'
import { ILoginUseCase } from '../domain/use-cases/login.usecase'
import { ISignupUseCase } from '../domain/use-cases/signup.usecase'
import { useLogin } from '../frameworks/hooks/use-login'
import { useLogout } from '../frameworks/hooks/use-logout'
import { useSignup } from '../frameworks/hooks/use-signup'
import { useUserData } from '../frameworks/hooks/use-user-data'

export class AuthService {
  constructor(
    private readonly loginUseCase: ILoginUseCase,
    private readonly signupUseCase: ISignupUseCase,
    private readonly getUserDataUseCase: IGetUserDataUseCase,
    private readonly tokenService: ITokenService,
    private readonly cacheService: () => ICacheService,
  ) {}

  userData = () => useUserData(this.getUserDataUseCase)

  login = () =>
    useLogin(this.loginUseCase, this.tokenService, this.cacheService)

  signup = () =>
    useSignup(this.signupUseCase, this.tokenService, this.cacheService)

  logout = () => useLogout(this.cacheService)
}
