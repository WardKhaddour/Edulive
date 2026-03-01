import { ICacheService } from '@/common/services/cache.service'
import { ID } from '@/common/types/id.type'
import { useMutation } from '@tanstack/react-query'
import { CART, COURSE, COURSES } from '../../constants/cache-keys'
import { IAddToCartUseCase } from '../../domain/use-cases/add-to-cart.usecase'

export const useAddToCart = (
  addToCartUseCase: IAddToCartUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (courseId: ID) => addToCartUseCase.execute(courseId),
    onSuccess(_, variables) {
      refetch(CART)
      refetch(COURSE(variables[0]))
      refetch(COURSES())
    },
  })

  return {
    addToCart: mutate,
    loading: isPending,
    isError,
    error,
  }
}
