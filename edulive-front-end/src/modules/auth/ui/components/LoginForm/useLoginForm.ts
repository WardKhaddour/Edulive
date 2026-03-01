import { isEmail, isMobilePhone } from '@/common/utils/validators'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

const schema = z.object({
  identifier: z
    .string()
    .refine(
      value => isEmail(value) || isMobilePhone(value),
      'Provide valid email or phone number',
    ),
  password: z.string().min(8, 'Password should be at least 8 characters'),
})

export type FormValues = {
  identifier: string
  password: string
}
export const useLoginForm = () => {
  const methods = useForm({
    defaultValues: {
      identifier: '',
      password: '',
    },
    resolver: zodResolver(schema),
  })

  return methods
}
