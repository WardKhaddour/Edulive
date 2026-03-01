import { breakpoints } from '@/common/constants/breakpoints'
import { Carousel, DataLoader } from '@/common/ui/components'
import { useSearchParams } from 'react-router-dom'
import { courseService } from '../../ioc/courses.ioc'
import { Course } from '../components/Course/Course'

export const SearchResults = () => {
  const [searchParams] = useSearchParams()

  const searchTerm = searchParams.get('q')
  const category = searchParams.get('category')
  const { courses, loading } = courseService.courses({
    search: searchTerm || '',
    categoryId: category || '',
  })

  if (loading) {
    return <DataLoader />
  }
  if (!courses || !courses.length) {
    return null
  }

  return (
    <main className='flex flex-col gap-3'>
      <h2 className='my-2 text-2xl font-semibold'>Results </h2>
      <section className='mt-8 flex flex-col gap-2'>
        <Carousel
          slides={courses}
          slidesToShow={3}
          showArrows
          infinite={courses.length > 2}
          responsive={[
            {
              breakpoint: breakpoints.lg,
              settings: {
                slidesToShow: 2,
              },
            },
            {
              breakpoint: breakpoints.md,
              settings: {
                slidesToShow: 1,
                arrows: false,
              },
            },
          ]}
          render={course => (
            <Course key={course.id} course={course} className='mx-3 h-44' />
          )}
        />
      </section>
    </main>
  )
}
