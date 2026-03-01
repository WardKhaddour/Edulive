import { Spinner, VideoPlayer } from '@/common/ui/components'
import {
  Link,
  Navigate,
  NavLink,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { courseService } from '../../ioc/courses.ioc'

export const Lesson = () => {
  const { lessonId, courseId } = useParams()
  const { lesson, loading } = courseService.lesson(lessonId || '')
  const { course } = courseService.courseDetails(courseId || '')

  const navigate = useNavigate()
  if (!lessonId || !courseId) {
    return <Navigate to={`/course/${courseId}`} />
  }
  if (loading) {
    return <Spinner fullScreen />
  }
  if (!lesson) {
    return <Navigate to={`/course/${courseId}`} />
  }

  const currentFolder =
    course?.type === 'R'
      ? course?.details.folders.find(folder =>
          folder.lessons.some(lesson => lesson.id === lessonId),
        )
      : undefined
  const nextLesson = currentFolder?.lessons.find(
    l => l.order === lesson.order + 1,
  )

  const previousLesson = currentFolder?.lessons.find(
    l => l.order === lesson.order - 1,
  )

  return (
    <main className='flex h-full max-h-full flex-col gap-8 py-8 md:grid md:grid-cols-12'>
      <Link
        to={`/course/${courseId}`}
        className='col-span-12 w-fit text-lg font-bold leading-3'
      >
        {course?.name}
      </Link>
      <nav className='sticky top-8 hidden h-full overflow-y-scroll rounded border border-silver md:col-span-4 md:block'>
        <ul className='flex flex-col'>
          <h4 className='p-3 text-xl font-medium'>{currentFolder?.name}</h4>
          {currentFolder?.lessons
            .sort((a, b) => a.order - b.order)
            .map(lesson => (
              <NavLink
                to={`/course/${courseId}/lesson/${lesson.id}`}
                className={({ isActive }) =>
                  `border-b border-silver px-4 py-2 transition-colors hover:bg-lightYellow ${isActive ? 'bg-lightYellow' : ''}`
                }
              >
                {lesson.order}. {lesson.name}
              </NavLink>
            ))}
        </ul>
      </nav>
      <div className='col-span-12 flex h-full max-h-full flex-col gap-4 rounded border border-silver p-8 md:col-span-8'>
        <h2 className='text-xl font-semibold'>
          {lesson.order}.{lesson.name}
        </h2>
        <VideoPlayer
          aspectRatio='20/9'
          src={lesson.path[0]}
          className='h-fit rounded border border-primary'
          onEnd={() => {
            if (nextLesson) {
              navigate(`/course/${courseId}/lesson/${nextLesson.id}`)
            }
          }}
        />

        <div className='flex w-full items-center justify-between'>
          {previousLesson ? (
            <Link
              className='w-fit rounded border border-primary bg-white px-4 py-2 text-lg font-medium text-primary'
              to={`/course/${courseId}/lesson/${previousLesson.id}`}
            >
              Previous
            </Link>
          ) : (
            <div></div>
          )}

          <Link
            className='w-fit rounded bg-primary px-4 py-2 text-lg font-medium text-white'
            to={
              nextLesson
                ? `/course/${courseId}/lesson/${nextLesson.id}`
                : `/course/${courseId}`
            }
          >
            {nextLesson ? 'Next' : 'Back to course'}
          </Link>
        </div>
      </div>
    </main>
  )
}
