import { ID } from '@/common/types/id.type'
import { useQuery } from '@tanstack/react-query'
import { LIVE_LESSONS } from '../../constants/cache-keys'
import { IGetLiveLessonsUseCase } from '../../domain/use-cases/get-live-lessons.usecase'

export const useLiveLessons = (
  getLiveLessonsUseCase: IGetLiveLessonsUseCase,
  courseId: ID,
) => {
  const { data, isLoading, error, isError } = useQuery({
    queryFn: () => getLiveLessonsUseCase.execute(courseId),
    queryKey: LIVE_LESSONS(courseId),
  })

  return {
    liveLessons: data,
    loading: isLoading,
    isError,
    error,
  }
}
