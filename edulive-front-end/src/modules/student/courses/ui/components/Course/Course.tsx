import { CartIcon, CartOffIcon } from '@/assets/icons'
import { Divider, IconButton, Rating } from '@/common/ui/components'
import { authService } from '@/modules/auth'
import { Course as CourseModel } from '@/modules/student/courses/domain/models/course.model'
import { courseService } from '@/modules/student/courses/ioc/courses.ioc'
import { Link } from 'react-router-dom'

type Props = {
  course: CourseModel
  className?: string
  cart?: boolean
  baseLink?: string
}

export const Course: React.FC<Props> = ({
  course,
  className,
  cart = true,
  baseLink = '/course',
}) => {
  const { isAuthenticated } = authService.userData()
  const { addToCart, loading: addToCartLoading } = courseService.addToCart()
  const { removeFromCart, loading: removeFromCartLoading } =
    courseService.removeFromCart()

  return (
    <Link
      to={`${baseLink}/${course.id}`}
      className={`relative flex gap-5 rounded border border-solid p-2 ${className}`}
    >
      <img
        src={course.cover[0]}
        className='h-full w-40 flex-1 rounded object-cover'
      />
      <div className='flex flex-1 flex-col justify-between'>
        <h3 className='text-lg font-semibold'>{course.name}</h3>
        <p className='text-xs text-darkGrey1'>
          {course.author.firstName + course.author.lastName}
        </p>
        <p className='flex justify-between'></p>
        <p className='flex items-center gap-2'>
          <Rating rating={course.rate} size='small' />
          {course.rate.toFixed(1) || 'Not rated'}
          {!!course.totalReviews && `(${course.totalReviews})`}
        </p>
        <Divider />
        <div className='flex items-center justify-between'>
          <p className='w-max text-lg font-semibold'>{course.price} S.P</p>
        </div>
      </div>
      {isAuthenticated && cart && (
        <IconButton
          icon={
            course.isAddedToCart ? (
              <CartOffIcon className='fill-primary' />
            ) : (
              <CartIcon />
            )
          }
          className=''
          disabled={addToCartLoading || removeFromCartLoading}
          onClick={e => {
            e.preventDefault()
            if (course.isAddedToCart) {
              return removeFromCart(course.id)
            }
            addToCart(course.id)
          }}
        />
      )}
    </Link>
  )
}
