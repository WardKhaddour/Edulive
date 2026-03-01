import { useQuery } from '@tanstack/react-query'
import { CATEGORIES } from '../../constants/cache-keys'
import { IGetCategoriesUseCase } from '../../domain/use-cases/get-categories.usecase'

export const useCategories = (getCategoriesUseCase: IGetCategoriesUseCase) => {
  const query = useQuery({
    queryFn: () => getCategoriesUseCase.execute(),
    queryKey: [CATEGORIES],
  })

  return {
    categories: query.data,
    loading: query.isLoading,
    error: query.error,
  }
}
