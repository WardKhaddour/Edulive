import { ID } from '@/common/types/id.type'
import { useQuery } from '@tanstack/react-query'
import { LESSON } from '../../constants/cache-keys'
import { IGetLessonUseCase } from '../../domain/use-cases/get-lesson.usecase'

export const useLesson = (
  getLessonUseCase: IGetLessonUseCase,
  lessonId: ID,
) => {
  const { data, isLoading, error, isError } = useQuery({
    queryFn: () => getLessonUseCase.execute(lessonId),
    queryKey: LESSON(lessonId),
  })

  return {
    lesson: data,
    loading: isLoading,
    isError,
    error,
  }
}
