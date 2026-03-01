import { CheckIcon } from '@/assets/icons'
import { SEARCH_BY_CATEGORY } from '@/common/constants/query-params'
import { Button, DataLoader, Divider, Rating } from '@/common/ui/components'
import { useResize } from '@/common/ui/hooks'
import { authService } from '@/modules/auth'
import { Link, Navigate, useParams } from 'react-router-dom'
import { courseService } from '../../ioc/courses.ioc'
import { CourseContent } from '../components/CourseContent/CourseContent'
import { CourseSidePreview } from '../components/CoursePreview/CoursePreview'
import { CourseReviews } from '../components/CourseReviews/CourseReviews'

export const Course = () => {
  const { courseId } = useParams()

  const { isAuthenticated } = authService.userData()
  const { enrollInCourse, loading: enrollInCourseLoading } =
    courseService.enrollInCourse()
  const { course, loading } = courseService.courseDetails(courseId || '')

  const { ref, size } = useResize<HTMLDivElement>(loading)
  if (!courseId) {
    return <Navigate to='/' />
  }
  if (loading) {
    return <DataLoader />
  }
  if (!course) {
    return <Navigate to='/' />
  }

  const bgHeight = `${size.height + 25}px`

  return (
    <main className='flex min-h-full flex-col gap-4'>
      <div className='flex gap-2 py-3 font-semibold text-darkPurple'>
        <Link to={SEARCH_BY_CATEGORY(course?.categories?.[0]?.id)}>
          {course?.categories?.[0]?.name}
        </Link>
        <span> {'>'}</span>
        <span>{course.name}</span>
      </div>
      <div className='relative gap-x-8 px-8 md:grid md:grid-cols-12'>
        <div
          className='absolute left-0 top-0 -z-10 w-full rounded bg-darkPurple'
          style={{
            height: bgHeight,
          }}
        ></div>
        <div className='col-span-8'>
          <div
            className='flex h-fit flex-col gap-3 px-2 py-2 text-lighterGrey md:px-8'
            ref={ref}
          >
            <h3 className='text-3xl font-bold'>{course.name}</h3>
            <p className='font-semibold'>{course.description}</p>
            <p className='flex items-center gap-3 text-primary'>
              <Rating rating={course.rate} />
              {course.totalReviews} (rating)
            </p>
            <div className='text-primary'>
              Instructor{' '}
              <Link
                to={`/profile/${course.author.id}`}
                className='text-lightGrey underline'
              >
                {course.author.firstName + course.author.lastName}
              </Link>
              <CourseSidePreview
                price={course.price}
                intro={course.intro?.[0]}
                className='md:hidden'
                courseId={course.id}
                isAddedToCart={course.isAddedToCart}
                isEnrolled={course.isEnrolled}
              />
            </div>
            {isAuthenticated && !course.isEnrolled && (
              <Button
                className='w-fit px-4 py-2 font-medium'
                text='lightPurple'
                onClick={() => enrollInCourse(course.id)}
                isLoading={enrollInCourseLoading}
              >
                Enroll
              </Button>
            )}
          </div>
          <div className='my-16 rounded border border-silver p-8'>
            <h3 className='text-2xl font-semibold'>What you will learn</h3>
            <ul className='flex flex-col md:grid md:grid-cols-2'>
              {Array.from({ length: 10 }).map((_, i) => (
                <li className='relative mt-3 ps-6' key={i}>
                  <CheckIcon className='absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2' />
                  "Hello"
                </li>
              ))}
            </ul>
          </div>
          <Divider />
          <CourseContent course={course} />
          <Divider />
          <CourseReviews course={course} />
        </div>
        <CourseSidePreview
          intro={course.intro?.[0]}
          price={course.price}
          courseId={course.id}
          isAddedToCart={course.isAddedToCart}
          isEnrolled={course.isEnrolled}
          className='sticky right-0 top-20 col-span-4 hidden rounded border-4 border-solid border-lightYellow bg-white px-2 py-8 md:flex'
        />
      </div>
    </main>
  )
}
