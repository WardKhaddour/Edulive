import { Button, FormInput } from '@/common/ui/components'
import { FormProvider, SubmitHandler } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { AUTH_KEY, AUTH_PATHS } from '../../routes'
import { useSignupContext } from '../../store/signup'
import { FormValues, useSignupForm } from './useSignupForm'

export const SignupForm = () => {
  const signupForm = useSignupForm()
  const { setValues } = useSignupContext()
  const navigate = useNavigate()
  const onSubmit: SubmitHandler<FormValues> = data => {
    setValues(data)
    navigate(`?${AUTH_KEY}=${AUTH_PATHS.signup2}`)
  }
  return (
    <FormProvider {...signupForm}>
      <form
        className='flex flex-col gap-3'
        onSubmit={signupForm.handleSubmit(onSubmit)}
      >
        <FormInput
          name='email'
          type='email'
          label='Email'
          placeholder='name@example.com'
        />
        <FormInput
          name='phoneNumber'
          type='phone'
          label='Phone Number'
          placeholder='999999999'
        />
        <FormInput
          name='password'
          type='password'
          label='Password'
          placeholder='Password'
        />
        <Button color='secondary' type='submit'>
          Continue
        </Button>
      </form>
    </FormProvider>
  )
}
