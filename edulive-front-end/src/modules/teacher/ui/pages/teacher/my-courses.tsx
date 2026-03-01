import { DataLoader, Divider } from '@/common/ui/components'
import { authService } from '@/modules/auth'
import { courseService } from '@/modules/student/courses'
import { Course } from '@/modules/student/courses/ui/components/Course/Course'

export const MyCourses = () => {
  const { loading, user } = authService.userData()
  const { courses } = courseService.courses({ authorId: user?.id })
  if (loading) {
    return <DataLoader />
  }
  const liveCourses = courses?.filter(course => course.type === 'L')
  const regularCourses = courses?.filter(course => course.type === 'R')

  return (
    <div className='flex flex-col gap-3'>
      <h2 className='text-2xl font-semibold'>My Courses</h2>
      <Divider />
      <h6 className='text-lg font-medium'>Live Courses</h6>
      <ul className='flex flex-col gap-5'>
        {liveCourses?.map(course => (
          <Course
            baseLink='/teacher/course'
            className='h-40'
            cart={false}
            key={course.id}
            course={course}
          />
        ))}
      </ul>
      <Divider className='my-5' />
      <h6 className='text-lg font-medium'>Regular Courses</h6>
      <ul className='flex flex-col gap-5'>
        {regularCourses?.map(course => (
          <Course
            baseLink='/teacher/course'
            className='h-40'
            cart={false}
            key={course.id}
            course={course}
          />
        ))}
      </ul>
    </div>
  )
}
