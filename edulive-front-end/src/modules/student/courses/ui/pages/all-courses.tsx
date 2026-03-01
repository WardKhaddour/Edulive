import { breakpoints } from '@/common/constants/breakpoints'
import { Carousel, DataLoader } from '@/common/ui/components'
import { Category } from '../../domain/models/category.model'
import { courseService } from '../../ioc/courses.ioc'
import { Course } from '../components/Course/Course'

type Props = {
  category: Category
}
const CoursesSlider: React.FC<Props> = ({ category }) => {
  const { courses, loading } = courseService.courses()

  if (loading) {
    return <DataLoader />
  }
  if (!courses || !courses.length) {
    return null
  }
  return (
    <section className='mt-8 flex flex-col gap-2'>
      <h3 className='text-lg font-bold'>{category.name} Courses</h3>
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
  )
}

export const AllCourses: React.FC = () => {
  const { categories, loading } = courseService.categories()
  if (loading) {
    return <DataLoader />
  }

  return (
    <main className='flex h-full flex-col gap-8'>
      {categories?.map(category => (
        <CoursesSlider category={category} key={category.id} />
      ))}
    </main>
  )
}
