import { ICacheService } from '@/common/services/cache.service'
import { ID } from '@/common/types/id.type'
import { COURSE } from '@/modules/student/courses/constants/cache-keys'
import { useMutation } from '@tanstack/react-query'
import { CreateLessonDto } from '../../domain/dtos/create-lesson.dto'
import { ICreateLessonUseCase } from '../../domain/use-cases/create-lesson.usecase'

export const useCreateLesson = (
  createLessonUseCase: ICreateLessonUseCase,
  cacheService: () => ICacheService,
  courseId: ID,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, error, isError } = useMutation({
    mutationFn: (lesson: CreateLessonDto) =>
      createLessonUseCase.execute(lesson),
    onSuccess() {
      refetch(COURSE(courseId))
    },
  })

  return {
    createLesson: mutate,
    loading: isPending,
    isError,
    error,
  }
}
