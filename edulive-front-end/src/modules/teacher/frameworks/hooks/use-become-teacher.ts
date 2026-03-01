import { ICacheService } from '@/common/services/cache.service'
import { USER_DATA } from '@/modules/auth/constants/cache-keys'
import { useMutation } from '@tanstack/react-query'
import { BecomeTeacherDto } from '../../domain/dtos/become-teacher.dto'
import { IBecomeTeacherUseCase } from '../../domain/use-cases/become-teacher.usecase'

export const useBecomeTeacher = (
  becomeTeacherUseCase: IBecomeTeacherUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (teacher: BecomeTeacherDto) =>
      becomeTeacherUseCase.execute(teacher),
    onSuccess() {
      refetch(USER_DATA)
    },
  })

  return{
    becomeTeacher:mutate,
    loading:isPending,
    error,
    isError
  }
}
