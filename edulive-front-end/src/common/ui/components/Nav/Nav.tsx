import { ArrowUpIcon, CartIcon, CloseIcon, MenuIcon } from '@/assets/icons'
import { SEARCH_BY_CATEGORY } from '@/common/constants/query-params'
import { useClickOutside } from '@/common/ui/hooks'
import { authService } from '@/modules/auth'
import { courseService } from '@/modules/student/courses'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Dropdown } from '../Dropdown/Dropdown'
import { IconButton } from '../IconButton/IconButton'
import { Search } from '../Search/Search'

type Props = {
  className?: string
}

export const MobileNav: React.FC<Props> = ({ className = '' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const ref = useClickOutside<HTMLDivElement>(() => setSidebarOpen(false))

  return (
    <nav className={className}>
      <input
        type='checkbox'
        checked={sidebarOpen}
        onChange={e => setSidebarOpen(e.target.checked)}
        className='peer hidden'
        id='toggle-nav'
      />
      <button className='cursor-pointer peer-checked:fixed peer-checked:right-5 peer-checked:top-6 peer-checked:z-40'>
        <label
          htmlFor='toggle-nav'
          className='transition-opacity hover:opacity-75'
        >
          {!sidebarOpen && <MenuIcon className='cursor-pointer' />}
          {sidebarOpen && (
            <IconButton
              icon={<CloseIcon className='h-full w-full cursor-pointer' />}
            />
          )}
        </label>
      </button>
      <div
        className='fixed left-0 top-0 z-40 h-screen w-1/2 -translate-x-full bg-lighterGrey transition-transform peer-checked:translate-x-0'
        ref={ref}
      ></div>
      <div className='fixed left-0 top-0 z-20 hidden h-screen w-full bg-grey bg-opacity-90 peer-checked:block'></div>
    </nav>
  )
}

export const DesktopNav: React.FC<Props> = ({ className = '' }) => {
  const { categories } = courseService.categories()
  const { isAuthenticated } = authService.userData()

  return (
    <nav className={`flex items-center justify-between ${className}`}>
      <Search className='h-11' />
      <div className='flex items-center gap-5'>
        <Dropdown
          render={isOpen => (
            <div className='flex items-center gap-3 font-bold text-darkGrey'>
              Categories
              <ArrowUpIcon
                className={`transition-transform ${isOpen ? '' : '-rotate-180'}`}
              />
            </div>
          )}
          options={categories || []}
          renderOption={option => (
            <Link to={SEARCH_BY_CATEGORY(option.id)}>{option.name}</Link>
          )}
          menuClassName='flex flex-col p-2 border border-solid border-primary rounded top-10'
        ></Dropdown>
        <Link to='/about-us'>About Us</Link>
        {isAuthenticated && (
          <Link to='/cart' className='h-6 w-6'>
            <CartIcon className='fill-primary' />
          </Link>
        )}
      </div>
    </nav>
  )
}
