import { Guard } from '@/modules/auth'
import { RouteObject } from 'react-router-dom'
import { AllCourses } from '../pages/all-courses'
import { Cart } from '../pages/cart'
import { Course } from '../pages/course'
import { Lesson } from '../pages/lesson'
import { Room } from '../pages/room'
import { SearchResults } from '../pages/search-results'

export const courseRoutes: RouteObject[] = [
  {
    path: '',
    element: <AllCourses />,
  },
  {
    path: 'room/:roomId',
    element: <Room />,
  },
  {
    path: 'search',
    element: <SearchResults />,
  },
  {
    path: 'cart',
    element: (
      <Guard role={['user', 'teacher']}>
        <Cart />
      </Guard>
    ),
  },
  {
    path: 'course/:courseId',
    element: (
      <Guard role={['user', 'teacher']}>
        <Course />
      </Guard>
    ),
  },
  {
    path: 'course/:courseId/lesson/:lessonId',
    element: (
      <Guard role={['user', 'teacher']}>
        <Lesson />
      </Guard>
    ),
  },
]
