import { UploadIcon } from '@/assets/icons'
import { ID } from '@/common/types/id.type'
import { Button, FormInput } from '@/common/ui/components'
import { Lesson } from '@/modules/student/courses/domain/models/lesson.model'
import { teacherService } from '@/modules/teacher/ioc/teacher.ioc'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'

type FormValues = {
  name: string
  file: File
}

type Props = {
  courseId: ID
  folderId: ID
  lessons: Lesson[]
}

export const CreateLessonForm: React.FC<Props> = ({
  courseId,
  folderId,
  lessons,
}) => {
  const createLessonForm = useForm<FormValues>()
  const { createLesson, loading } = teacherService.createLesson(courseId)

  const onSubmit: SubmitHandler<FormValues> = data => {
    createLesson({ ...data, folderId })
  }

  return (
    <div className='flex flex-col gap-4'>
      <FormProvider {...createLessonForm}>
        <form
          className='flex flex-col gap-4 rounded border border-silver p-2'
          onSubmit={createLessonForm.handleSubmit(onSubmit)}
        >
          <FormInput name='name' label='Lesson name' />
          <FormInput
            name='file'
            type='file'
            Preview={'div'}
            Button={{
              types: ['video/*'],
              id: 'lesson-file',
              element: (
                <div className='flex cursor-pointer items-center gap-2'>
                  <span className='text-lg font-medium'>Upload Lesson</span>
                  <span className='flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-grey p-4 text-center text-white'>
                    <UploadIcon />
                  </span>
                </div>
              ),
            }}
          />
          <Button
            isLoading={loading}
            type='submit'
            className='self-end px-8 text-white'
          >
            Save
          </Button>
        </form>
      </FormProvider>

      {lessons.length ? (
        <ul className='flex flex-col gap-2 rounded border border-silver p-2'>
          {lessons.map(lesson => (
            <li key={lesson.id}>{lesson.name}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
