import { Avatar, Button, Divider, FormInput } from '@/common/ui/components'
import { CourseDetails } from '@/modules/student/courses/domain/models/course-details.model'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { Fragment } from 'react/jsx-runtime'
import { courseService } from '../../../ioc/courses.ioc'

type FormValues = {
  rating: number
  comment: string
}

type Props = {
  course: CourseDetails
}
export const CourseReviews: React.FC<Props> = ({ course }) => {
  const addReviewForm = useForm<FormValues>()
  const { addReview, loading } = courseService.addReview()
  const onSubmit: SubmitHandler<FormValues> = data => {
    addReview(
      { ...data, courseId: course.id },
      {
        onSuccess() {
          addReviewForm.reset()
        },
      },
    )
  }
  return (
    <div className='my-4 flex flex-col gap-8 p-8'>
      <h3 className='text-2xl font-semibold'>Reviews</h3>
      {course.isEnrolled && (
        <FormProvider {...addReviewForm}>
          <form
            className='flex flex-col gap-2'
            onSubmit={addReviewForm.handleSubmit(onSubmit)}
          >
            <h5 className='text-lg font-semibold'>Add Review</h5>

            <FormInput name='rating' type='rate' />
            <FormInput
              name='comment'
              label='Your Review'
              type='textarea'
              labelClassName='text-base text-darkGrey'
            />
            <Button isLoading={loading} type='submit' className='self-end px-8'>
              Add Review
            </Button>
          </form>
        </FormProvider>
      )}
      <ul className='flex flex-col gap-4'>
        {course.reviews.map(review => (
          <Fragment key={review.id}>
            <li className='flex flex-col gap-2'>
              <div className='flex items-center gap-2'>
                <span>
                  <Avatar src={review.user.avatar?.[0]} size='small' />
                </span>
                <span>
                  {review.user.firstName} {review.user.lastName}
                </span>
              </div>
              <div className='text-lg font-medium'>{review.comment}</div>
            </li>
            <Divider />
          </Fragment>
        ))}
      </ul>
    </div>
  )
}
