import { LogoSmall } from '@/assets/icons'
import { HeaderDropdown } from '@/common/ui/components'
import { Link } from 'react-router-dom'

type Props = {
  className?: string
}

export const TeacherHeader: React.FC<Props> = ({ className }) => {
  return (
    <header
      className={`flex h-16 w-full items-center justify-between gap-8 border-b border-b-grey bg-white py-2 ${className}`}
    >
      <Link to='/teacher'>
        <LogoSmall className='h-10 w-10 sm:block' />
      </Link>
      <HeaderDropdown />
    </header>
  )
}
