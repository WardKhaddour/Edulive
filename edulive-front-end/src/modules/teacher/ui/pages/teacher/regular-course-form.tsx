import {
  Accordion,
  Button,
  DataLoader,
  FormInput,
} from '@/common/ui/components'
import { courseService } from '@/modules/student/courses'
import { teacherService } from '@/modules/teacher/ioc/teacher.ioc'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { Link, Navigate, useParams } from 'react-router-dom'
import * as z from 'zod'
import { CreateLessonForm } from '../../components'

const schema = z.object({
  name: z
    .string({ message: 'Course name is required' })
    .min(3, 'Name must be at least 3 characters'),
})

type FormValues = {
  name: string
}

export const RegularCourseForm = () => {
  const { id } = useParams()
  const scheduleLessonForm = useForm<FormValues>({
    resolver: zodResolver(schema),
  })
  const { course, loading } = courseService.courseDetails(id || '')

  const { createFolder, loading: createFolderLoading } =
    teacherService.createFolder()

  if (loading) {
    return <DataLoader />
  }
  if (course?.type !== 'R') {
    return <Navigate to={`/teacher/create-course/live/${id}`} />
  }

  const onSubmit: SubmitHandler<FormValues> = data => {
    createFolder({
      ...data,
      courseId: course.id,
    })
  }
  return (
    <section className='flex flex-col'>
      <h2 className='mb-5 text-xl font-bold'>Create Folder</h2>
      <FormProvider {...scheduleLessonForm}>
        <form
          className='mb-5 rounded border border-silver p-3'
          onSubmit={scheduleLessonForm.handleSubmit(onSubmit)}
        >
          <FormInput
            name='name'
            label='Folder name'
            className='mb-4'
            labelClassName='text-sm'
          />

          <Button
            type='submit'
            color='darkPurple'
            className='mb-2 mt-5 self-start px-8 font-bold'
            text='lightYellow'
            isLoading={createFolderLoading}
          >
            Save Folder
          </Button>
        </form>
      </FormProvider>

      <h2 className='mb-5 text-xl font-bold'>Folders</h2>
      <Accordion>
        <ul className='flex flex-col gap-5'>
          {course.details.folders?.map(folder => (
            <Accordion.Item id={folder.id}>
              <li key={folder.id} className='rounded border border-silver p-3'>
                <Accordion.Header>
                  <h4 className='mb-3 text-xl font-semibold'>{folder.name}</h4>
                </Accordion.Header>
                <Accordion.Body>
                  <CreateLessonForm
                    lessons={folder.lessons}
                    folderId={folder.id}
                    courseId={course.id}
                  />
                </Accordion.Body>
              </li>
            </Accordion.Item>
          ))}
        </ul>
      </Accordion>
      <Link
        className='my-4 self-end rounded bg-primary px-8 py-2 text-white'
        to='/teacher/my-courses'
      >
        Continue
      </Link>
    </section>
  )
}
