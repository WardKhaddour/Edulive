import { useState } from 'react'

type AvatarProps = {
  src?: string
  alt?: string
  size?: 'small' | 'medium' | 'large' | 'x-large'
  border?: string
  notification?: boolean
  className?: string
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'medium',
  border = 'border-gray-300',
  notification = false,
  className = '',
}) => {
  const [loadError, setLoadError] = useState(false)
  const placeholder = alt?.slice(0, 2).toUpperCase() || ''
  const sizeClasses = {
    small: 'w-8  aspect-square h-full',
    medium: 'w-12  aspect-square h-full',
    large: 'w-16  aspect-square h-full',
    'x-large': 'w-20  aspect-square h-full',
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-200 ${className}`}
    >
      {src && !loadError ? (
        <img
          className={`rounded-full ${sizeClasses[size]} ${border}`}
          src={src}
          alt={alt}
          onError={() => setLoadError(true)}
          onLoad={() => setLoadError(false)}
        />
      ) : (
        <span
          className={`inline-flex items-center justify-center ${sizeClasses[size]} ${border}`}
        >
          {placeholder}
        </span>
      )}
      {notification && (
        <span className='absolute right-0 top-0 block h-3 w-3 rounded-full bg-red-400 ring-2 ring-white'></span>
      )}
    </div>
  )
}
