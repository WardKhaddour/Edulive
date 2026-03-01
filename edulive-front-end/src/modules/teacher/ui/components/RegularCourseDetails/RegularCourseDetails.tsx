import { Accordion, Divider } from '@/common/ui/components'
import { CourseDetails } from '@/modules/student/courses/domain/models/course-details.model'
import { Fragment } from 'react/jsx-runtime'

type Props = {
  course: CourseDetails
}
export const RegularCourseDetails: React.FC<Props> = ({ course }) => {
  if (course.type !== 'R') {
    return null
  }

  return (
    <Accordion alwaysOpen>
      <ul className='flex flex-col rounded border border-silver'>
        {course.details?.folders?.map(folder => (
          <Fragment key={folder.id}>
            <li className='relative mt-3 px-6 py-2 text-xl font-medium'>
              <Accordion.Item id={folder.id}>
                <Accordion.Header>
                  {folder.order}.{folder.name}
                </Accordion.Header>
                <Accordion.Body>
                  <ul className='mt-5 flex flex-col gap-2'>
                    {folder.lessons.map(lesson => (
                      <li key={lesson.id} className='px-4 text-base font-light'>
                        <p>
                          {lesson.order}. {lesson.name}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Accordion.Body>
              </Accordion.Item>
            </li>
            <Divider />
          </Fragment>
        ))}
      </ul>
    </Accordion>
  )
}
