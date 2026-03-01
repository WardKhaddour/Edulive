import { ID } from '@/common/types/id.type'
import { useMutation } from '@tanstack/react-query'
import { IEnrollInCourseUseCase } from '../../domain/use-cases/enroll-in-course.usecase'
import { COURSE, COURSES } from '../../constants/cache-keys'
import { ICacheService } from '@/common/services/cache.service'

export const useEnrollInCourse = (
  enrollInCourseUseCase: IEnrollInCourseUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (courseId: ID) => enrollInCourseUseCase.execute(courseId),
    onSuccess(_, variables) {
      refetch(COURSE(variables[0]))
      refetch(COURSES())
    },
  })

  return {
    enrollInCourse: mutate,
    loading: isPending,
    isError,
    error,
  }
}
