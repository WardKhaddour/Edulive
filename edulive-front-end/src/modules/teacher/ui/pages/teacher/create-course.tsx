import { Button, Checkbox, Divider, FormInput } from '@/common/ui/components'
import { courseService } from '@/modules/student/courses'
import { teacherService } from '@/modules/teacher/ioc/teacher.ioc'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from 'zod'

const schema = z.object({
  name: z
    .string({ message: 'Course name is required' })
    .min(3, 'Name must be at least 3 characters'),
  price: z
    .string({ message: 'Price is required' })
    .refine(value => parseFloat(value) && parseFloat(value) > 0, {
      message: 'Price must be positive number',
    }),
  description: z
    .string({ message: 'Course description is required' })
    .min(20, 'description must be at least 20 characters'),
  categories: z.string(),
  cover: z
    .any()
    .refine(file => file instanceof File && file.type.includes('image'), {
      message: 'Cover must be image',
    }),
  intro: z
    .any()
    .refine(file => file instanceof File && file.type.includes('video'), {
      message: 'Intro must be video',
    }),
})

type FormValues = {
  name: string
  price: string
  description: string
  categories: string[]
  intro: File
  cover: File
  capacity?: number
}

export const CreateCourse = () => {
  const [isLive, setIsLive] = useState(false)
  const { categories } = courseService.categories()
  const { createCourse, loading } = teacherService.createCourse()
  const navigate = useNavigate()
  const createCourseForm = useForm<FormValues>({
    resolver: zodResolver(schema),
  })
  const onSubmit: SubmitHandler<FormValues> = data => {
    const { capacity, price, ...rest } = data
    const onSuccess = (id: string) => {
      if (isLive) {
        return navigate(`/teacher/create-course/live/${id}`)
      }
      return navigate(`/teacher/create-course/regular/${id}`)
    }
    if (capacity) {
      return createCourse(
        {
          ...rest,
          price: parseFloat(price),
          options: { capacity },
        },
        { onSuccess },
      )
    }
    createCourse({ ...rest, price: parseFloat(price) }, { onSuccess })
  }
  return (
    <section className='flex flex-col gap-5'>
      <h2 className='text-2xl font-semibold'>Create Course</h2>
      <Divider />
      <FormProvider {...createCourseForm}>
        <form
          className='flex flex-col gap-4'
          onSubmit={createCourseForm.handleSubmit(onSubmit)}
        >
          <div className='flex flex-col gap-4 sm:flex-row'>
            <FormInput name='name' label='Course Name' />
            <FormInput name='price' label='Course Price (S.P)' />
          </div>
          <div className='flex flex-col gap-4 sm:flex-row'>
            <FormInput
              name='description'
              label='Course Description'
              type='textarea'
              rows={3}
            />
            <FormInput
              label='Categories'
              name='categories'
              type='select'
              options={
                categories?.map(cat => ({
                  label: cat.name,
                  value: cat.id,
                })) || []
              }
            />
          </div>

          <FormInput
            name='cover'
            type='file'
            Button={{
              element: (
                <span className='block w-36 cursor-pointer rounded bg-purple px-4 py-2 text-center text-white'>
                  Upload Cover
                </span>
              ),
              types: ['image/*'],
              id: 'cover',
            }}
            Preview={'div'}
          />
          <FormInput
            name='intro'
            type='file'
            Button={{
              element: (
                <span className='block w-36 cursor-pointer rounded bg-purple px-4 py-2 text-center text-white'>
                  Upload Intro
                </span>
              ),
              maxSize: 1000,
              types: ['video/*'],
              id: 'intro',
            }}
            Preview={'div'}
          />

          <Checkbox
            id='isLive'
            label='Is Live'
            value={isLive}
            onChange={setIsLive}
          />
          {isLive && (
            <FormInput name='capacity' label='Capacity' className='w-48' />
          )}
          <Button isLoading={loading} type='submit' className='self-end px-8'>
            Save
          </Button>
        </form>
      </FormProvider>
    </section>
  )
}
