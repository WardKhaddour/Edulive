import { ID } from '@/common/types/id.type'
import { useQuery } from '@tanstack/react-query'
import { COURSES } from '../../constants/cache-keys'
import { IGetAllCoursesUseCase } from '../../domain/use-cases/get-courses.usecase'

export const useCourses = (
  getCoursesUseCase: IGetAllCoursesUseCase,
  {
    authorId,
    categoryId,
    search,
  }: { categoryId?: ID; authorId?: ID; search?: string } = {},
) => {
  const query = useQuery({
    queryFn: () => getCoursesUseCase.execute({ categoryId, authorId, search }),
    queryKey: COURSES(categoryId, authorId, search),
  })

  return {
    courses: query.data,
    loading: query.isLoading,
    error: query.error,
  }
}
