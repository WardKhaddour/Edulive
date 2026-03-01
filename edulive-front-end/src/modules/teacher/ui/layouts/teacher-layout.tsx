import { AddIcon, CourseIcon } from '@/assets/icons'
import { Divider } from '@/common/ui/components'
import { Fragment } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { TeacherHeader } from '../components'

const navLinks = [
  {
    link: '/teacher/my-courses',
    icon: <CourseIcon className='h-6 w-6 fill-current' />,
    label: 'My Courses',
  },

  {
    link: '/teacher/create-course',
    icon: <AddIcon className='h-6 w-6 fill-current' />,
    label: 'Create Course',
  },
]

export const TeacherLayout = () => {
  return (
    <>
      <TeacherHeader className='px-4 lg:px-24' />
      <div className='relative grid grid-cols-12 gap-4 px-4 py-8 lg:px-24'>
        <nav className='sticky top-5 col-span-2 flex h-fit w-full flex-col gap-4 border-e border-e-silver px-2 py-2 sm:col-span-4'>
          {navLinks.map(({ link, label, icon }) => (
            <Fragment key={link}>
              <NavLink
                to={link}
                className={({ isActive }) =>
                  `flex w-fit items-center rounded text-xl font-medium text-primary sm:w-full sm:gap-3 sm:px-1 sm:py-2 ${isActive ? 'bg-primary text-white' : ''}`
                }
              >
                <span>{icon}</span>
                <span className='hidden sm:block'>{label}</span>
              </NavLink>
              <Divider />
            </Fragment>
          ))}
        </nav>
        <main className='col-span-10 rounded border border-silver p-3 sm:col-span-8'>
          <Outlet />
        </main>
      </div>
    </>
  )
}
