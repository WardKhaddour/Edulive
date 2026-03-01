import { Button, FormInput } from '@/common/ui/components'
import { authService } from '@/modules/auth/ioc/auth.ioc'
import { FormProvider, SubmitHandler } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { AUTH_KEY, AUTH_PATHS } from '../../routes'
import { FormValues, useLoginForm } from './useLoginForm'

type Props = {
  onClose?: () => void
}
export const LoginForm: React.FC<Props> = ({ onClose }) => {
  const loginForm = useLoginForm()
  const { login, loading } = authService.login()
  const onSubmit: SubmitHandler<FormValues> = data => {
    login(
      {
        identifier: data.identifier,
        password: data.password,
      },
      {
        onSuccess: onClose,
      },
    )
  }

  return (
    <FormProvider {...loginForm}>
      <form
        className='flex flex-col gap-3'
        onSubmit={loginForm.handleSubmit(onSubmit)}
      >
        <FormInput
          name='identifier'
          type='email'
          label='Email'
          placeholder='name@example.com'
        />
        <FormInput
          name='password'
          type='password'
          label='Password'
          placeholder='Password'
        />
        <Link
          to={`?${AUTH_KEY}=${AUTH_PATHS.forgotPassword}`}
          className='w-fit self-end'
        >
          Forgot Password?
        </Link>
        <Button color='secondary' type='submit' isLoading={loading}>
          Login
        </Button>
      </form>
    </FormProvider>
  )
}
