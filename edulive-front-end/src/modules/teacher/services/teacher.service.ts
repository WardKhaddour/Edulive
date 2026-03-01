import { ICacheService } from '@/common/services/cache.service'
import { IBecomeTeacherUseCase } from '../domain/use-cases/become-teacher.usecase'
import { ICreateCourseUseCase } from '../domain/use-cases/create-course.usecase'
import { ICreateFolderUseCase } from '../domain/use-cases/create-folder.usecase'
import { ICreateLessonUseCase } from '../domain/use-cases/create-lesson.usecase'
import { IScheduleLiveLessonUseCase } from '../domain/use-cases/schedule-live-lesson.usecase'
import { useBecomeTeacher } from '../frameworks/hooks/use-become-teacher'
import { useCreateCourse } from '../frameworks/hooks/use-create-course'
import { useCreateFolder } from '../frameworks/hooks/use-create-folder'
import { useCreateLesson } from '../frameworks/hooks/use-create-lesson'
import { useScheduleLiveLesson } from '../frameworks/hooks/use-schedule-live-lesson'

export class TeacherService {
  constructor(
    private readonly becomeTeacherUseCase: IBecomeTeacherUseCase,
    private readonly createCourseUseCase: ICreateCourseUseCase,
    private readonly scheduleLiveLessonUseCase: IScheduleLiveLessonUseCase,
    private readonly createFolderUseCase: ICreateFolderUseCase,
    private readonly createLessonUseCase: ICreateLessonUseCase,
    private readonly cacheService: () => ICacheService,
  ) {}

  becomeTeacher = () =>
    useBecomeTeacher(this.becomeTeacherUseCase, this.cacheService)

  createCourse = () => useCreateCourse(this.createCourseUseCase)

  scheduleLiveLesson = (args: Parameters<typeof useScheduleLiveLesson>[2]) =>
    useScheduleLiveLesson(
      this.scheduleLiveLessonUseCase,
      this.cacheService,
      args,
    )

  createFolder = () =>
    useCreateFolder(this.createFolderUseCase, this.cacheService)

  createLesson = (args: Parameters<typeof useCreateLesson>[2]) =>
    useCreateLesson(this.createLessonUseCase, this.cacheService, args)
}
