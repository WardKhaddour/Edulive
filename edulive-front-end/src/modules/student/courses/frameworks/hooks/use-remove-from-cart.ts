import { ICacheService } from '@/common/services/cache.service'
import { ID } from '@/common/types/id.type'
import { useMutation } from '@tanstack/react-query'
import { CART, COURSE, COURSES } from '../../constants/cache-keys'
import { IRemoveFromCartUseCase } from '../../domain/use-cases/remove-from-cart.usecase'

export const useRemoveFromCart = (
  removeFromCartUseCase: IRemoveFromCartUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (courseId: ID) => removeFromCartUseCase.execute(courseId),
    onSuccess(_, variables) {
      refetch(COURSE(variables[0]))
      refetch(COURSES())
      refetch(CART)
    },
  })

  return {
    removeFromCart: mutate,
    loading: isPending,
    isError,
    error,
  }
}
