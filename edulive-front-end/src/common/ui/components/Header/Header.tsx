import { LogoLarge, LogoSmall } from '@/assets/icons'
import { AUTH_KEY, AUTH_PATHS, authService } from '@/modules/auth'
import { Link } from 'react-router-dom'
import { HeaderDropdown } from '../HeaderDropdown/HeaderDropdown'
import { DesktopNav, MobileNav } from '../Nav/Nav'

type Props = {
  className?: string
}

const Logo: React.FC<Props> = ({ className = '' }) => {
  return (
    <Link to='/' className={className}>
      <LogoLarge className='h-auto w-32 sm:hidden' />
      <LogoSmall className='hidden h-10 w-10 sm:block' />
    </Link>
  )
}

const Auth = () => {
  const { isAuthenticated } = authService.userData()

  if (isAuthenticated) {
    return <HeaderDropdown />
  }
  return (
    <Link
      to={`?${AUTH_KEY}=${AUTH_PATHS.login}`}
      className='rounded border border-solid border-primary bg-lightYellow px-5 py-2'
    >
      Login
    </Link>
  )
}

export const Header: React.FC<Props> = ({ className }) => {
  return (
    <div className='h-16'>
      <header
        className={`fixed left-0 top-0 z-20 flex h-16 w-full items-center justify-between gap-8 border-b border-b-grey bg-white py-2 ${className}`}
      >
        <MobileNav className='sm:hidden' />
        <Logo className='' />
        <DesktopNav className='hidden basis-full sm:flex' />
        <Auth />
      </header>
    </div>
  )
}
