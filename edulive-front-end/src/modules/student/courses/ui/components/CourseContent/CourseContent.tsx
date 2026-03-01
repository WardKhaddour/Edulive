import { Accordion, Divider } from '@/common/ui/components'
import { CourseDetails } from '@/modules/student/courses/domain/models/course-details.model'
import { Link } from 'react-router-dom'
import { Fragment } from 'react/jsx-runtime'
import { LiveCourseContent } from '../LiveCourseContent/LiveCourseContent'

type Props = {
  course: CourseDetails
}
export const CourseContent: React.FC<Props> = ({ course }) => {
  const { isEnrolled } = course
  return (
    <div className='my-4 flex flex-col gap-2 p-8'>
      <h3 className='text-2xl font-semibold'>Course Content</h3>
      {course.type === 'R' && (
        <>
          <p className=''>{course.details?.folders?.length} Sections</p>
          <Accordion alwaysOpen>
            <ul className='flex flex-col rounded border border-silver'>
              {course.details?.folders.map(folder => (
                <Fragment key={folder.id}>
                  <li className='relative mt-3 px-6 py-2 text-xl font-medium'>
                    <Accordion.Item id={folder.id}>
                      <Accordion.Header>
                        {folder.order}.{folder.name}
                      </Accordion.Header>
                      <Accordion.Body>
                        <ul className='mt-5 flex flex-col gap-2'>
                          {folder.lessons.map(lesson => (
                            <li
                              key={lesson.id}
                              className='px-4 text-base font-light'
                            >
                              {isEnrolled ? (
                                <Link to={`lesson/${lesson.id}`}>
                                  {lesson.order}. {lesson.name}
                                </Link>
                              ) : (
                                <p>
                                  {lesson.order}. {lesson.name}
                                </p>
                              )}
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
        </>
      )}
      {course.type === 'L' && (
        <LiveCourseContent
          detailsId={course.details.id}
          isEnrolled={course.isEnrolled}
        />
      )}
    </div>
  )
}
