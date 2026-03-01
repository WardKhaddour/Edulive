import { useQuery } from '@tanstack/react-query'
import { CART } from '../../constants/cache-keys'
import { IGetCartUseCase } from '../../domain/use-cases/get-cart.usecase'

export const useCart = (getCartUseCase: IGetCartUseCase) => {
  const query = useQuery({
    queryFn: () => getCartUseCase.execute(),
    queryKey: [CART],
  })

  return {
    cart: query.data,
    loading: query.isLoading,
    error: query.error,
  }
}
