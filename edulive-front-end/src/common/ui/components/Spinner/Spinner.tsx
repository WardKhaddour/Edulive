import { LogoSmall } from '@/assets/icons'
import { createPortal } from 'react-dom'

type Props = {
  color?: 'primary' | 'purple' | 'darkPurple' | 'darkGrey' | 'grey' | 'white'
  size?: 'sm' | 'md' | 'lg'
  fullScreen?: boolean
}

export const Spinner: React.FC<Props> = ({
  color = 'primary',
  fullScreen,
  size = 'sm',
}) => {
  const spinner = (
    <div
      className={`animate-spin rounded-full border-2 border-solid border-t-transparent shadow-md ${size === 'sm' && 'h-4 w-4 border-2'} ${size === 'md' && 'h-8 w-8 border-4'} ${size === 'lg' && 'h-10 w-10 border-8'} ${color === 'primary' && 'border-primary'} ${color === 'white' && 'border-white'} ${color === 'darkGrey' && 'border-darkGrey'} ${color === 'grey' && 'border-grey'} ${color === 'purple' && 'border-purple'} ${color === 'darkPurple' && 'border-darkPurple'} `}
    ></div>
  )

  if (fullScreen) {
    return createPortal(
      <div className='bg-lighterBlue fixed left-0 top-0 z-50 flex h-screen w-screen flex-col items-center justify-center gap-8 bg-opacity-50'>
        <LogoSmall className='h-36 w-36' />
        {spinner}
      </div>,
      document.body,
    )
  }
  return <div className='relative'>{spinner}</div>
}
