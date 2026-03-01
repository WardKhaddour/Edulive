import { RouteObject } from 'react-router-dom'
import { ConfirmDetails } from '../pages/become-teacher/confirm-details'
import { ContactInfo } from '../pages/become-teacher/contact-info'
import { TeacherInfo } from '../pages/become-teacher/teacher-info'

export const becomeTeacherRoutes: RouteObject[] = [
  {
    path: '',
    element: <TeacherInfo />,
  },
  {
    path: 'contact',
    element: <ContactInfo />,
  },
  {
    path: 'confirm',
    element: <ConfirmDetails />,
  },
]
