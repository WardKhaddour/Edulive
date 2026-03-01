import { ArrowUpIcon } from '@/assets/icons'
import { Button, FormInput } from '@/common/ui/components'
import { FormProvider, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { AUTH_KEY, AUTH_PATHS } from '../../routes'

export const ForgotPasswordForm = () => {
  const methods = useForm()

  return (
    <FormProvider {...methods}>
      <form
        className='flex flex-col gap-3'
        onSubmit={methods.handleSubmit(data => {
          console.log(data)
        })}
      >
        <h2 className='flex items-center gap-3 text-lg font-medium'>
          <Link to={`?${AUTH_KEY}=${AUTH_PATHS.login}`}>
            <ArrowUpIcon className='-rotate-90' />
          </Link>
          Forgot your password?
        </h2>
        <p>Enter your email to get reset password instructions</p>
        <FormInput name='email' type='email' label='Email' />
        <Button color='secondary'>Submit</Button>
      </form>
    </FormProvider>
  )
}
