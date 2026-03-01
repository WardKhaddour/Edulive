import { useMutation } from '@tanstack/react-query'
import { CreateCourseDto } from '../../domain/dtos/create-course.dto'
import { ICreateCourseUseCase } from '../../domain/use-cases/create-course.usecase'

export const useCreateCourse = (createCourseUseCase: ICreateCourseUseCase) => {
  const { mutate, isPending, error, isError } = useMutation({
    mutationFn: (course: CreateCourseDto) =>
      createCourseUseCase.execute(course),
  })

  return {
    createCourse: mutate,
    loading: isPending,
    isError,
    error,
  }
}
