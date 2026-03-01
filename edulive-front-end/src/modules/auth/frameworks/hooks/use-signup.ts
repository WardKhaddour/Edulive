import { ICacheService } from '@/common/services/cache.service'
import { ITokenService } from '@/common/services/token.service'
import { useMutation } from '@tanstack/react-query'
import { USER_DATA } from '../../constants/cache-keys'
import { SignupCredentialsDto } from '../../domain/dtos/signup-credentials.dto'
import { ISignupUseCase } from '../../domain/use-cases/signup.usecase'

export const useSignup = (
  signupUseCase: ISignupUseCase,
  tokenService: ITokenService,
  cacheService: () => ICacheService,
) => {
  const { setCacheData, invalidateAll } = cacheService()
  const mutation = useMutation({
    mutationFn: (signupCredentialsDto: SignupCredentialsDto) =>
      signupUseCase.execute(signupCredentialsDto),
    onSuccess(data) {
      setCacheData(USER_DATA, data.user)
      tokenService.setAccessToken(data.accessToken)
      tokenService.setRefreshToken(data.refreshToken)
      invalidateAll()
    },
  })

  return {
    signup: mutation.mutate,
    loading: mutation.isPending,
    error: mutation.error,
  }
}
