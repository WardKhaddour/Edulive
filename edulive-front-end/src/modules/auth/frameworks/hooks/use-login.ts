import { ICacheService } from '@/common/services/cache.service'
import { ITokenService } from '@/common/services/token.service'
import { useMutation } from '@tanstack/react-query'
import { USER_DATA } from '../../constants/cache-keys'
import { LoginCredentialsDto } from '../../domain/dtos/login-credentials.dto'
import { ILoginUseCase } from '../../domain/use-cases/login.usecase'

export const useLogin = (
  loginUseCase: ILoginUseCase,
  tokenService: ITokenService,
  cacheService: () => ICacheService,
) => {
  const { setCacheData, invalidateAll } = cacheService()
  const mutation = useMutation({
    mutationFn: (loginCredentials: LoginCredentialsDto) =>
      loginUseCase.execute(loginCredentials),

    onSuccess(data) {
      setCacheData(USER_DATA, data.user)
      tokenService.setAccessToken(data.accessToken)
      tokenService.setRefreshToken(data.refreshToken)
      invalidateAll()
    },
  })

  return {
    login: mutation.mutate,
    loading: mutation.isPending,
    error: mutation.error,
  }
}
