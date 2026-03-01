import { ID } from '@/common/types/id.type'
import { DataLoader } from '@/common/ui/components'
import { courseService } from '@/modules/student/courses'
import { Link, Navigate } from 'react-router-dom'

type Props = {
  detailsId: ID
}
export const LiveCourseDetails: React.FC<Props> = ({ detailsId }) => {
  const { liveLessons, loading } = courseService.liveLessons(detailsId)

  if (loading) {
    return <DataLoader />
  }
  if (!liveLessons) {
    return <Navigate to='/teacher' />
  }

  return (
    <div className='flex flex-col gap-3'>
      <h6 className='text-lg font-medium'>Lessons</h6>
      <ul className='flex flex-col gap-2'>
        {liveLessons.map(lesson => (
          <li key={lesson.id} className='px-4 text-base font-light'>
            <Link to={`room/${lesson.id}`}>{lesson.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
