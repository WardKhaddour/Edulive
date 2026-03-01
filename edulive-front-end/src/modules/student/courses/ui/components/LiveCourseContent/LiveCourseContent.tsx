import { ID } from '@/common/types/id.type'
import { DataLoader } from '@/common/ui/components'
import { Link } from 'react-router-dom'
import { courseService } from '../../../ioc/courses.ioc'

type Props = {
  detailsId: ID
  isEnrolled: boolean
}
export const LiveCourseContent: React.FC<Props> = ({
  detailsId,
  isEnrolled,
}) => {
  const { liveLessons, loading } = courseService.liveLessons(detailsId)
  if (loading) {
    return <DataLoader />
  }
  if (!liveLessons || liveLessons.length === 0) {
    return 'No Lessons available'
  }

  return (
    <ul className='flex flex-col gap-2'>
      {liveLessons.map(lesson => (
        <li key={lesson.id} className='px-4 text-base font-light'>
          {isEnrolled ? (
            <Link to={`/room/${lesson.id}`}>{lesson.name}</Link>
          ) : (
            <p>{lesson.name}</p>
          )}
        </li>
      ))}
    </ul>
  )
}
