import { ID } from '@/common/types/id.type'
import { Button, VideoPlayer } from '@/common/ui/components'
import { AUTH_KEY, AUTH_PATHS, authService } from '@/modules/auth'
import { courseService } from '@/modules/student/courses/ioc/courses.ioc'
import { useNavigate } from 'react-router-dom'

type Props = {
  courseId: ID
  intro: string | string[]
  price: number
  className?: string
  isAddedToCart?: boolean
  isEnrolled?: boolean
}
export const CourseSidePreview: React.FC<Props> = ({
  intro,
  price,
  className = '',
  courseId,
  isAddedToCart,
  isEnrolled,
}) => {
  const { isAuthenticated } = authService.userData()
  const navigate = useNavigate()
  const { addToCart, loading: addToCartLoading } = courseService.addToCart()
  const { removeFromCart, loading: removeFromCartLoading } =
    courseService.removeFromCart()

  return (
    <div className={`flex h-fit flex-col gap-5 ${className}`}>
      <VideoPlayer src={intro} className='min-h-52 w-full' />
      <p className='text-lg font-medium'>{price} S.P</p>
      {isAuthenticated ? (
        isAddedToCart ? (
          isEnrolled ? null : (
            <Button
              color='darkPurple'
              className='text-lg font-bold text-white'
              isLoading={removeFromCartLoading}
              onClick={() => removeFromCart(courseId)}
            >
              Remove From Cart
            </Button>
          )
        ) : (
          <Button
            color='darkPurple'
            className='text-lg font-bold text-white'
            isLoading={addToCartLoading}
            onClick={() => addToCart(courseId)}
          >
            Add to Cart
          </Button>
        )
      ) : (
        <Button
          color='darkPurple'
          className='text-lg font-bold text-white'
          onClick={() => navigate(`?${AUTH_KEY}=${AUTH_PATHS.login}`)}
        >
          Login to enroll
        </Button>
      )}
    </div>
  )
}
