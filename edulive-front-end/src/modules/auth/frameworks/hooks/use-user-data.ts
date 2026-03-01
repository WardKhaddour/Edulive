import { useQuery } from '@tanstack/react-query'
import { USER_DATA } from '../../constants/cache-keys'
import { IGetUserDataUseCase } from '../../domain/use-cases/get-user-data.usecase'

export const useUserData = (getUserDataUseCase: IGetUserDataUseCase) => {
  const query = useQuery({
    queryFn: () => getUserDataUseCase.execute(),
    queryKey: [USER_DATA],
    throwOnError: () => false,
    retry: false,
  })

  return {
    user: query.data,
    isAuthenticated: !query.isError && Boolean(query.data),
    loading: query.isLoading,
    error: query.error,
  }
}
