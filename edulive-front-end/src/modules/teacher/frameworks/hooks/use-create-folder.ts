import { ICacheService } from '@/common/services/cache.service'
import { COURSE } from '@/modules/student/courses/constants/cache-keys'
import { useMutation } from '@tanstack/react-query'
import { CreateFolderDto } from '../../domain/dtos/create-folder.dto'
import { ICreateFolderUseCase } from '../../domain/use-cases/create-folder.usecase'

export const useCreateFolder = (
  createFolderUseCase: ICreateFolderUseCase,
  cacheService: () => ICacheService,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, error, isError } = useMutation({
    mutationFn: (course: CreateFolderDto) =>
      createFolderUseCase.execute(course),
    onSuccess(_, { courseId }) {
      refetch(COURSE(courseId))
    },
  })

  return {
    createFolder: mutate,
    loading: isPending,
    isError,
    error,
  }
}
