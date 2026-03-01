import { Button, DataLoader } from '@/common/ui/components'
import { courseService } from '../../ioc/courses.ioc'
import { Course } from '../components/Course/Course'

export const Cart: React.FC = () => {
  const { cart, loading } = courseService.cart()
  const { buyCart, loading: buyLoading } = courseService.buyCart()
  if (loading) {
    return <DataLoader />
  }

  return (
    <main className='mt-8 flex flex-col gap-3'>
      <div className='flex w-full items-center justify-between'>
        <h2 className='text-2xl font-bold'>My Cart</h2>
        {cart?.length ? (
          <Button
            isLoading={buyLoading}
            disabled={buyLoading}
            onClick={() => buyCart()}
            className='self-start px-4'
          >
            Order All
          </Button>
        ) : null}
      </div>
      <div className='flex h-full flex-wrap gap-8'>
        {cart?.length ? (
          cart?.map(course => (
            <Course course={course} key={course.id} className='h-44' />
          ))
        ) : (
          <p className='text-lg'>Your cart is empty</p>
        )}
      </div>
    </main>
  )
}
