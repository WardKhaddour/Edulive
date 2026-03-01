const THEME_CLASSES = {
  primary: 'bg-primary text-white',
  success: 'bg-green text-white',
  error: 'bg-red text-white',
  info: 'bg-lighterBlue text-lightBlue',
}

type Props = {
  label: string
  icon?: React.FC<{ className?: string }> | string
  onClick?: () => void

  className?: string
} & (
  | {
      theme: 'primary' | 'success' | 'error' | 'info'
    }
  | {
      background: string
    }
)

const renderIcon = (Icon?: React.FC<{ className?: string }> | string) => {
  if (!Icon) {
    return null
  }
  if (typeof Icon === 'string') {
    return (
      <span className='h-4 w-4'>
        <img src={Icon} className='mr-1 h-full w-full' />
      </span>
    )
  }
  return <Icon className='mr-2' />
}

export const Chip: React.FC<Props> = ({
  label,
  icon: Icon,
  onClick,
  className = '',
  ...rest
}) => {
  const themeClass = 'theme' in rest && rest.theme && THEME_CLASSES[rest.theme]

  return (
    <span
      className={`flex w-fit items-center gap-1 rounded-full ${themeClass} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      style={
        !themeClass && 'background' in rest
          ? {
              background: rest.background,
              color: 'white',
            }
          : {}
      }
      onClick={onClick}
    >
      {renderIcon(Icon)}
      <span>{label}</span>
    </span>
  )
}
