import { ICacheService } from '@/common/services/cache.service'
import { useMutation } from '@tanstack/react-query'
import { COURSE } from '../../constants/cache-keys'
import { AddReviewDto } from '../../domain/dtos/add-review.dto'
import { IAddReviewUseCase } from '../../domain/use-cases/add-review.usecase'

export const useAddReview = (
  addReviewUseCase: IAddReviewUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (review: AddReviewDto) => addReviewUseCase.execute(review),
    onSuccess(_, variables) {
      refetch(COURSE(variables.courseId))
    },
  })

  return {
    addReview: mutate,
    loading: isPending,
    isError,
    error,
  }
}
