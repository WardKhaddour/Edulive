import { StarIcon } from '@/assets/icons'

type Props = {
  totalStars?: number
  rating: number
  onChange?: (rate: number) => void
  changeable?: boolean
  size?: 'small' | 'medium' | 'large'
}

export const Rating = ({
  totalStars = 5,
  rating,
  onChange,
  changeable,
  size = 'small',
}: Props) => {
  const handleStarClick = (index: number) => {
    onChange?.(index + 1)
  }
  const sizeClass = {
    small: 'h-4 w-4',
    medium: 'h-6 w-6',
    large: 'h-8 w-8',
  }

  return (
    <span className='flex items-center'>
      {[...Array(totalStars)].map((_, index) => (
        <button
          key={index}
          type='button'
          onClick={() => handleStarClick(index)}
          className={`${
            index < rating ? 'text-yellow' : 'text-silver'
          } focus:outline-none ${changeable ? 'cursor-pointer' : 'cursor-text'}`}
        >
          <StarIcon className={sizeClass[size]} />
        </button>
      ))}
    </span>
  )
}
