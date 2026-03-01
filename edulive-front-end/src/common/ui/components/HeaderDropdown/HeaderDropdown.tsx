import { authService } from '@/modules/auth'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Avatar } from '../Avatar/Avatar'
import { Dropdown } from '../Dropdown/Dropdown'

type MenuOption = {
  label: string
  path?: string
  action?: () => void
}

export const HeaderDropdown = () => {
  const { user } = authService.userData()
  const { logout } = authService.logout()
  const { pathname } = useLocation()
  const isTeacherLayout =
    pathname.includes('/teacher') || pathname === '/become-teacher'
      ? true
      : false
  let teacherOption: MenuOption = {
    label: 'Start Teaching',
    path: '/become-teacher',
  }
  if (isTeacherLayout) {
    teacherOption = {
      label: 'Student',
      path: '/',
    }
  }
  if (!isTeacherLayout && user?.isTeacher) {
    teacherOption = {
      label: 'Teacher',
      path: '/teacher',
    }
  }

  const navigate = useNavigate()
  const menuOptions: MenuOption[] = [
    { label: 'Profile', path: '/my-profile' },
    { label: 'My Learning', path: '/my-learning' },
    teacherOption,
    {
      label: 'Logout',
      action: () => {
        logout()
        navigate('/')
      },
    },
  ]
  return (
    <Dropdown
      options={menuOptions}
      render={() => <Avatar src={user?.avatar[0]} alt={user?.firstName} />}
      menuClassName='top-16 w-max rounded border border-primary bg-white shadow-lg shadow-grey after:absolute after:-top-1 after:right-3 after:-z-10 after:h-5 after:w-5 after:rotate-45 after:border after:border-primary after:bg-white'
      renderOption={option => {
        const className =
          'me-8 w-max px-4 block py-1 text-lg font-medium text-primary transition-opacity hover:opacity-75'
        return option.action ? (
          <button className={className} onClick={option.action}>
            {option.label}
          </button>
        ) : (
          <Link to={option.path ? option.path : '/'} className={className}>
            {option.label}
          </Link>
        )
      }}
    />
  )
}
