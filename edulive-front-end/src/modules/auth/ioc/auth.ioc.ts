import { cacheService, graphQLClient, tokenService } from '@/common/ioc/app.ioc'
import { GetUserDataUseCase } from '../domain/use-cases/get-user-data.usecase'
import { LoginUseCase } from '../domain/use-cases/login.usecase'
import { SignupUseCase } from '../domain/use-cases/signup.usecase'
import { AuthService } from '../services/auth.service'

const loginUseCase = new LoginUseCase(graphQLClient)
const signupUseCase = new SignupUseCase(graphQLClient)
const getUserDataUseCase = new GetUserDataUseCase(graphQLClient)

export const authService = new AuthService(
  loginUseCase,
  signupUseCase,
  getUserDataUseCase,
  tokenService,
  cacheService,
)
