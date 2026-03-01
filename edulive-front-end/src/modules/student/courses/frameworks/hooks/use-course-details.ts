import { ID } from '@/common/types/id.type'
import { useQuery } from '@tanstack/react-query'
import { COURSE } from '../../constants/cache-keys'
import { IGetCourseUseCase } from '../../domain/use-cases/get-course.usecase'

export const useCourseDetails = (
  getCourseUseCase: IGetCourseUseCase,
  courseId: ID,
) => {
  const query = useQuery({
    queryFn: () => getCourseUseCase.execute(courseId),
    queryKey: COURSE(courseId),
  })

  return {
    course: query.data,
    loading: query.isLoading,
    error: query.error,
  }
}
