import {
  isEmail,
  isMobilePhone,
  isStrongPassword,
} from '@/common/utils/validators'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { useSignupContext } from '../../store/signup'

const schema = z.object({
  email: z.string().refine(value => isEmail(value), 'Provide valid email'),
  phoneNumber: z
    .string()
    .refine(value => isMobilePhone(value), 'Provide valid phone number'),
  password: z
    .string()
    .refine(
      value => isStrongPassword(value),
      'Password must have 1 lowercase, 1 uppercase, 1 number, one special character and should be at least 8 characters',
    ),
})

export type FormValues = {
  email: string
  phoneNumber: string
  password: string
}
export const useSignupForm = () => {
  const { getValues } = useSignupContext()
  const values = getValues()
  const methods = useForm<FormValues>({
    defaultValues: {
      email: values.email || '',
      phoneNumber: values.phoneNumber || '',
      password: values.password || '',
    },
    resolver: zodResolver(schema),
  })

  return methods
}
