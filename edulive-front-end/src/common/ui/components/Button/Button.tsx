import { ButtonHTMLAttributes } from 'react'
import { Spinner } from '../Spinner/Spinner'

const colors: Record<ColorsVariants, string> = {
  primary: 'text-secondary',
  secondary: 'text-primary',
  purple: 'text-purple',
  darkPurple: 'text-darkPurple',
  lightPurple: 'text-lightPurple',
  lightYellow: 'text-lightYellow',
  none: '',
}

const backgrounds: Record<ColorsVariants, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  purple: 'bg-purple',
  darkPurple: 'bg-darkPurple',
  lightPurple: 'bg-white',
  lightYellow: 'bg-lightYellow',
  none: '',
}
const textColors: Record<ColorsVariants, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  purple: 'text-purple',
  darkPurple: 'text-darkPurple',
  lightPurple: 'text-lightPurple',
  lightYellow: 'text-lightYellow',
  none: 'text-transparent',
}

const borders: Record<ColorsVariants, string> = {
  primary: 'border border-primary',
  secondary: 'border border-primary',
  purple: 'border border-purple',
  darkPurple: 'border border-darkPurple',
  lightPurple: 'border border-lightPurple',
  lightYellow: 'border-lightYellow',
  none: '',
}

const justifyContent = {
  start: 'justify-start',
  end: 'justify-end',
  center: 'justify-center',
}

const borderRadius = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
}

type ColorsVariants =
  | 'primary'
  | 'secondary'
  | 'purple'
  | 'lightPurple'
  | 'lightYellow'
  | 'darkPurple'
  | 'none'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  color?: ColorsVariants
  variant?: 'contained' | 'outlined' | 'text'
  isLoading?: boolean
  justify?: 'start' | 'end' | 'center'
  radius?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  text?: ColorsVariants
  border?: ColorsVariants
}

export const Button: React.FC<Props> = ({
  className = 'w-full',
  type = 'button',
  variant = 'contained',
  color = 'primary',
  text,
  justify = 'center',
  isLoading,
  children,
  disabled,
  border,
  radius = 'md',
  ...rest
}) => {
  const variantClasses = {
    outlined: `${borders[border || color]} ${textColors[text || 'primary']}`,
    contained: `${backgrounds[color]} ${border ? borders[border] : ''} ${colors[text || color]}`,
    text: `${textColors[text || color]} ${border ? borders[border] : ''} bg-transparent`,
  }

  return (
    <button
      className={`flex items-center disabled:cursor-not-allowed disabled:bg-opacity-50 ${variantClasses[variant]} ${className.split(' ').some(c => c.startsWith('h-')) ? '' : 'h-11'} ${borderRadius[radius]} ${justifyContent[justify]} ${className} `}
      type={type}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? <Spinner size='sm' color='white' /> : children}
    </button>
  )
}
