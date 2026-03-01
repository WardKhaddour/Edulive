import { Avatar, Button, FormInput, UploadFiles } from '@/common/ui/components'
import { isMobilePhone } from '@/common/utils/validators'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
} from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from 'zod'
import { useTeacherDetails } from '../../store/use-techer-details'

const schema = z.object({
  avatar: z
    .any()
    .refine(value => value instanceof File || typeof value === 'string'),
  firstName: z
    .string({ message: 'First name is required' })
    .min(3, { message: 'First name must have at least 3 characters' }),
  lastName: z
    .string({ message: 'Last name is required' })
    .min(3, { message: 'Last name must have at least 3 characters' }),
  email: z
    .string({ message: 'Email is required' })
    .email({ message: 'Please provide a valid email' }),
  phoneNumber: z
    .string({ message: 'Phone number is required' })
    .refine(isMobilePhone, { message: 'Please provide a valid phone number' }),
  description: z
    .string({ message: 'Description is required' })
    .min(30, { message: 'Description must have at least 30 characters' }),
})

type FormValues = {
  avatar: File | string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  description: string
}

export const TeacherInfo = () => {
  const navigate = useNavigate()
  const { teacherDetails, updateDetails } = useTeacherDetails()
  const teacherInfoForm = useForm<FormValues>({
    defaultValues: {
      avatar: teacherDetails?.avatar || '',
      firstName: teacherDetails?.firstName,
      lastName: teacherDetails?.lastName,
      email: teacherDetails?.email || '',
      phoneNumber: teacherDetails?.phoneNumber,
      description: teacherDetails?.description || '',
    },
    resolver: zodResolver(schema),
  })

  const handleSubmit: SubmitHandler<FormValues> = data => {
    updateDetails(data)
    navigate('/become-teacher/contact')
  }
  return (
    <div className='grid grid-cols-12'>
      <FormProvider {...teacherInfoForm}>
        <form
          className='col-span-12 flex w-full flex-col gap-4 md:col-span-8'
          onSubmit={teacherInfoForm.handleSubmit(handleSubmit)}
        >
          <Controller
            name='avatar'
            control={teacherInfoForm.control}
            render={({ field }) => (
              <div className='flex items-center gap-3'>
                <label htmlFor='' className='text-lg'>
                  Profile photo
                </label>
                <UploadFiles
                  initialValues={[field.value || '']}
                  limit={1}
                  onChange={files => field.onChange(files[0])}
                >
                  <UploadFiles.Button
                    id='avatar'
                    element={
                      field.value ? (
                        <UploadFiles.Preview
                          renderImage={({ src }) => (
                            <Avatar
                              className='mx-auto cursor-pointer ring ring-primary'
                              size='x-large'
                              src={src}
                              alt={teacherDetails?.firstName}
                            />
                          )}
                        />
                      ) : (
                        <Avatar size='x-large' />
                      )
                    }
                    types={['image/*']}
                  />
                </UploadFiles>
              </div>
            )}
          />
          <div className='flex flex-col gap-4 sm:flex-row'>
            <FormInput name='firstName' label='First Name' className='w-full' />
            <FormInput name='lastName' label='Last Name' className='w-full' />
          </div>
          <div className='flex flex-col gap-4 sm:flex-row'>
            <FormInput
              name='email'
              type='email'
              label='Email'
              className='w-full'
            />
            <FormInput
              name='phoneNumber'
              type='phone'
              label='Phone Number'
              className='w-full'
            />
          </div>
          <FormInput
            name='description'
            type='textarea'
            label='Description'
            rows={4}
          />
          <Button type='submit' className='self-end px-10'>
            Save
          </Button>
        </form>
      </FormProvider>
    </div>
  )
}
