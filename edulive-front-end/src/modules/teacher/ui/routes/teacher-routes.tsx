import { Navigate, RouteObject } from 'react-router-dom'
import { CourseDetails } from '../pages/teacher/course-details'
import { CreateCourse } from '../pages/teacher/create-course'
import { LiveCourseForm } from '../pages/teacher/live-course-form'
import { MyCourses } from '../pages/teacher/my-courses'
import { RegularCourseForm } from '../pages/teacher/regular-course-form'
import { Room } from '../pages/teacher/room'

export const teacherRoutes: RouteObject[] = [
  {
    path: '',
    element: <Navigate to='/teacher/my-courses' />,
  },
  {
    path: 'course/:id',
    element: <CourseDetails />,
  },
  {
    path: 'course/:id/room/:roomId',
    element: <Room />,
  },
  {
    path: 'my-courses',
    element: <MyCourses />,
  },
  {
    path: 'create-course',
    element: <CreateCourse />,
  },
  {
    path: 'create-course/live/:id',
    element: <LiveCourseForm />,
  },
  {
    path: 'create-course/regular/:id',
    element: <RegularCourseForm />,
  },
]
