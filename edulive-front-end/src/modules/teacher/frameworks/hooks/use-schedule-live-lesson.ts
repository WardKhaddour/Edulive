import { ICacheService } from '@/common/services/cache.service'
import { LIVE_LESSONS } from '@/modules/student/courses/constants/cache-keys'
import { useMutation } from '@tanstack/react-query'
import { ScheduleLiveLessonDto } from '../../domain/dtos/schedule-live-lesson.dto'
import { IScheduleLiveLessonUseCase } from '../../domain/use-cases/schedule-live-lesson.usecase'
import { ID } from '@/common/types/id.type'

export const useScheduleLiveLesson = (
  scheduleLiveLessonUseCase: IScheduleLiveLessonUseCase,
  cacheService: () => ICacheService,
  courseDetailsId: ID,
) => {
  const { refetch } = cacheService()
  const { mutate, isPending, error, isError } = useMutation({
    mutationFn: (course: ScheduleLiveLessonDto) =>
      scheduleLiveLessonUseCase.execute(course),
    onSuccess() {
      refetch(LIVE_LESSONS(courseDetailsId))
    },
  })

  return {
    scheduleLiveLesson: mutate,
    loading: isPending,
    isError,
    error,
  }
}
