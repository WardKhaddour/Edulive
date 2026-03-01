import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { useSignupContext } from '../../store/signup'

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  avatar: z
    .any()
    .refine(
      value => value === '' || value instanceof File,
      'Upload valid image',
    ),
})

export type FormValues = {
  firstName: string
  lastName: string
  avatar?: File | string | null
}
export const useCompleteSignupForm = () => {
  const { getValues } = useSignupContext()
  const values = getValues()
  const methods = useForm<FormValues>({
    defaultValues: {
      firstName: values.firstName || '',
      lastName: values.lastName || '',
      avatar: values.avatar || '',
    },
    resolver: zodResolver(schema),
  })

  return methods
}
