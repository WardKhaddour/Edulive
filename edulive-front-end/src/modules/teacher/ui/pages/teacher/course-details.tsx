import { StarIcon } from '@/assets/icons'
import { DataLoader, Divider } from '@/common/ui/components'
import { courseService } from '@/modules/student/courses'
import { Navigate, useParams } from 'react-router-dom'
import { LiveCourseDetails } from '../../components/LiveCourseDetails/LiveCourseDetails'
import { RegularCourseDetails } from '../../components/RegularCourseDetails/RegularCourseDetails'

export const CourseDetails = () => {
  const { id } = useParams()
  const { course, loading } = courseService.courseDetails(id || '')
  if (loading) {
    return <DataLoader />
  }
  if (!course) {
    return <Navigate to='/teacher' />
  }
  return (
    <section className='flex flex-col gap-2'>
      <img className='h-72 w-full rounded' src={course.cover?.[0]} />
      <h2 className='text-xl font-semibold'>{course.name}</h2>
      <p className='text-lg'>{course.description}</p>
      <p>{course.price} (S.P)</p>
      <Divider />
      {course.type === 'R' && <RegularCourseDetails course={course} />}
      {course.type === 'L' && (
        <LiveCourseDetails detailsId={course.details.id} />
      )}

      <Divider />
      <h6 className='text-lg font-medium'>Reviews</h6>
      <ul className='flex flex-col gap-2'>
        {course.reviews.map(review => (
          <li className='flex flex-col'>
            <span>{review.user.firstName + ' ' + review.user.lastName}</span>
            <span className='flex items-center gap-1'>
              {review.comment} {review.rating}
              <StarIcon />
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
