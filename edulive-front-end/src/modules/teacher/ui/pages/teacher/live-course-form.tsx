import { Button, DataLoader, FormInput } from '@/common/ui/components'
import { courseService } from '@/modules/student/courses'
import { teacherService } from '@/modules/teacher/ioc/teacher.ioc'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { Link, Navigate, useParams } from 'react-router-dom'
import * as z from 'zod'

const schema = z.object({
  name: z
    .string({ message: 'Course name is required' })
    .min(3, 'Name must be at least 3 characters'),
  date: z.date(),
  time: z.date(),
  duration: z
    .string({ message: 'Duration is required' })
    .refine(value => parseFloat(value) && parseFloat(value) > 0, {
      message: 'Duration must be positive number',
    }),
})

type FormValues = {
  name: string
  date: Date
  time: Date
  duration: string
}

export const LiveCourseForm = () => {
  const { id } = useParams()
  const scheduleLessonForm = useForm<FormValues>({
    resolver: zodResolver(schema),
  })
  const { course, loading } = courseService.courseDetails(id || '')
  const courseDetailsId = course?.type === 'L' ? course?.details.id : ''
  const { liveLessons } = courseService.liveLessons(courseDetailsId || '')
  const { scheduleLiveLesson, loading: scheduleLiveLessonLoading } =
    teacherService.scheduleLiveLesson(courseDetailsId)

  if (loading) {
    return <DataLoader />
  }
  if (course?.type !== 'L') {
    return <Navigate to={`/teacher/create-course/regular/${id}`} />
  }

  const onSubmit: SubmitHandler<FormValues> = data => {
    scheduleLiveLesson({
      ...data,
      duration: parseFloat(data.duration),
      course: course.id,
    })
  }
  return (
    <section className='flex flex-col'>
      <h2 className='mb-5 text-xl font-bold'>Schedule Lessons</h2>
      <FormProvider {...scheduleLessonForm}>
        <form
          className='mb-5 rounded border border-silver p-3'
          onSubmit={scheduleLessonForm.handleSubmit(onSubmit)}
        >
          <FormInput
            name='name'
            label='Lesson name'
            className='mb-4'
            labelClassName='text-sm'
          />
          <div className='flex flex-col gap-4 sm:flex-row'>
            <FormInput
              type='date'
              name='date'
              label='Lesson date'
              labelClassName='text-sm'
            />
            <FormInput
              type='time'
              name='time'
              label='Lesson time'
              labelClassName='text-sm'
            />
            <FormInput
              name='duration'
              label='Lesson duration'
              labelClassName='text-sm'
            />
          </div>
          <Button
            type='submit'
            color='darkPurple'
            className='mb-2 mt-5 self-start px-8 font-bold'
            text='lightYellow'
            isLoading={scheduleLiveLessonLoading}
          >
            Save Lesson
          </Button>
        </form>
      </FormProvider>

      <h2 className='mb-5 text-xl font-bold'>Scheduled Lessons</h2>
      <ul className='flex flex-col gap-5'>
        {liveLessons?.map(lesson => (
          <li key={lesson.id} className='rounded border border-silver p-3'>
            <h4 className='mb-3 text-xl font-semibold'>{lesson.name}</h4>
            <div className='flex items-center gap-1'>
              <p className='font-medium'>Lesson Time: </p>
              <p className='text-sm text-darkGrey'>
                {lesson.date} {lesson.time}
              </p>
            </div>
            <div className='flex items-center gap-1'>
              <p className='font-medium'>Duration: </p>
              <p className='text-sm text-darkGrey'>{lesson.duration}h</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        className='my-4 self-end rounded bg-primary px-8 py-2 text-white'
        to='/teacher/my-courses'
      >
        Continue
      </Link>
    </section>
  )
}
