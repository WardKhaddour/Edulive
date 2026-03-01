import { cacheService, graphQLClient } from '@/common/ioc/app.ioc'
import { BecomeTeacherUseCase } from '../domain/use-cases/become-teacher.usecase'
import { CreateCourseUseCase } from '../domain/use-cases/create-course.usecase'
import { CreateFolderUseCase } from '../domain/use-cases/create-folder.usecase'
import { CreateLessonUseCase } from '../domain/use-cases/create-lesson.usecase'
import { ScheduleLiveLessonUseCase } from '../domain/use-cases/schedule-live-lesson.usecase'
import { TeacherService } from '../services/teacher.service'

const becomeTeacherUseCase = new BecomeTeacherUseCase(graphQLClient)
const createCourseUseCase = new CreateCourseUseCase(graphQLClient)
const scheduleLiveLessonUseCase = new ScheduleLiveLessonUseCase(graphQLClient)
const createFolderUseCase = new CreateFolderUseCase(graphQLClient)
const createLessonUseCase = new CreateLessonUseCase(graphQLClient)

export const teacherService = new TeacherService(
  becomeTeacherUseCase,
  createCourseUseCase,
  scheduleLiveLessonUseCase,
  createFolderUseCase,
  createLessonUseCase,
  cacheService,
)
