import { Guard } from '@/modules/auth'
import { CourseLayout, courseRoutes } from '@/modules/student/courses'
import {
  BecomeTeacherLayout,
  becomeTeacherRoutes,
  TeacherLayout,
  teacherRoutes,
} from '@/modules/teacher'
import { RouteObject } from 'react-router-dom'
import { MainLayout } from '../layouts/main-layout'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '',
        element: <CourseLayout />,
        children: courseRoutes,
      },
      {
        path: 'become-teacher',
        element: (
          <Guard role={['user', 'teacher']}>
            <BecomeTeacherLayout />
          </Guard>
        ),
        children: becomeTeacherRoutes,
      },
    ],
  },
  {
    path: '/teacher',
    element: <TeacherLayout />,
    children: teacherRoutes,
  },
]
