import { ICacheService } from '@/common/services/cache.service'
import { useMutation } from '@tanstack/react-query'
import { CART, COURSES } from '../../constants/cache-keys'
import { IBuyCartUseCase } from '../../domain/use-cases/buy-cart.usecase'

export const useBuyCart = (
  buyCartUseCase: IBuyCartUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: () => buyCartUseCase.execute(),
    onSuccess() {
      refetch(COURSES())
      refetch(CART)
    },
  })

  return {
    buyCart: mutate,
    loading: isPending,
    isError,
    error,
  }
}
