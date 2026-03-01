import { useQueryClient } from '@tanstack/react-query'

export interface ICacheService {
  setCacheData: (key: string | string[], value: object) => void
  getCacheData: <T>(key: string | string[]) => T | undefined
  removeCacheData: (key: string | string[]) => void
  clearCache: () => void
  invalidateAll: () => void
  refetch: (key: string | string[]) => Promise<void>
}

export const useCache: () => ICacheService = () => {
  const queryClient = useQueryClient()

  const setCacheData = (key: string | string[], value: object) =>
    queryClient.setQueryData(key instanceof Array ? key : [key], value)

  const getCacheData = <T>(key: string | string[]) =>
    queryClient.getQueryData<T>(key instanceof Array ? key : [key])

  const removeCacheData = (key: string | string[]) => {
    queryClient.setQueryData(key instanceof Array ? key : [key], null)
    queryClient.removeQueries({ queryKey: key instanceof Array ? key : [key] })
  }
  const clearCache = () => queryClient.clear()

  const invalidateAll = () => {
    queryClient.resetQueries()
    queryClient.refetchQueries()
  }

  const refetch = (key: string | string[]) =>
    queryClient.refetchQueries({
      queryKey: key instanceof Array ? key : [key],
    })

  return {
    setCacheData,
    getCacheData,
    removeCacheData,
    clearCache,
    refetch,
    invalidateAll,
  }
}
