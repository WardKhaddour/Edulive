import { Button, FormInput } from '@/common/ui/components'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as z from 'zod'
import { useTeacherDetails } from '../../store/use-techer-details'

const schema = z.object({
  website: z
    .string()
    .url({ message: 'Please provide a valid URL' })
    .optional()
    .or(z.literal('')),
  linkedin: z
    .string()
    .url({ message: 'Please provide a valid URL' })
    .optional()
    .or(z.literal('')),
  x: z
    .string()
    .url({ message: 'Please provide a valid URL' })
    .optional()
    .or(z.literal('')),
  youtube: z
    .string()
    .url({ message: 'Please provide a valid URL' })
    .optional()
    .or(z.literal('')),
})

type FormValues = {
  website?: string
  linkedin?: string
  x?: string
  youtube?: string
}

export const ContactInfo = () => {
  const navigate = useNavigate()
  const { teacherDetails, updateDetails } = useTeacherDetails()
  const contactInfoForm = useForm<FormValues>({
    defaultValues: {
      website: teacherDetails?.website || '',
      linkedin: teacherDetails?.linkedin || '',
      x: teacherDetails?.x || '',
      youtube: teacherDetails?.youtube || '',
    },
    resolver: zodResolver(schema),
  })

  const handleSubmit: SubmitHandler<FormValues> = data => {
    updateDetails(data)
    navigate('/become-teacher/confirm')
  }

  return (
    <div className='grid grid-cols-12'>
      <FormProvider {...contactInfoForm}>
        <form
          className='col-span-12 flex w-full flex-col gap-4 md:col-span-8'
          onSubmit={contactInfoForm.handleSubmit(handleSubmit)}
        >
          <FormInput
            name='website'
            label='Website'
            placeholder='https://yourwebsite.com'
          />
          <FormInput
            name='linkedin'
            label='LinkedIn'
            placeholder='https://linkedin.com/in/yourprofile'
          />
          <FormInput
            name='x'
            label='x'
            placeholder='https://x.com/yourhandle'
          />
          <FormInput
            name='youtube'
            label='YouTube'
            placeholder='https://youtube.com/yourchannel'
          />
          <Button type='submit' className='self-end px-10'>
            Save
          </Button>
        </form>
      </FormProvider>
    </div>
  )
}
