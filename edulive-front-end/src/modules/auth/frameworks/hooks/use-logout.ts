import { tokenService } from '@/common/ioc/app.ioc'
import { ICacheService } from '@/common/services/cache.service'

export const useLogout = (cacheService: () => ICacheService) => {
  const { invalidateAll } = cacheService()
  return {
    logout() {
      invalidateAll()
      tokenService.clearTokens()
    },
  }
}
