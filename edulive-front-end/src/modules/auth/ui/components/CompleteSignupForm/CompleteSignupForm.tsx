import { ArrowUpIcon } from '@/assets/icons'
import { Avatar, Button, FormInput, UploadFiles } from '@/common/ui/components'
import { authService } from '@/modules/auth/ioc/auth.ioc'
import React, { useEffect } from 'react'
import { Controller, FormProvider, SubmitHandler } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { AUTH_KEY, AUTH_PATHS } from '../../routes'
import { useSignupContext } from '../../store/signup'
import { FormValues, useCompleteSignupForm } from './useCompleteSignupForm'

type Props = {
  onClose?: () => void
}
export const CompleteSignupForm: React.FC<Props> = ({ onClose }) => {
  const signupForm = useCompleteSignupForm()
  const { setValues, getValues } = useSignupContext()
  const { signup, loading } = authService.signup()
  const { email, phoneNumber, password } = getValues()
  const navigate = useNavigate()
  useEffect(() => {
    if (!email || !phoneNumber || !password) {
      navigate(`?${AUTH_KEY}=${AUTH_PATHS.signup}`)
    }
  }, [email, phoneNumber, password, navigate])
  const onSubmit: SubmitHandler<FormValues> = data => {
    if (!email || !phoneNumber || !password) {
      return
    }
    setValues(data)
    signup(
      {
        email,
        phoneNumber: `+${phoneNumber}`,
        password,
        ...data,
        avatar: data.avatar || null,
      },
      {
        onSuccess: onClose,
      },
    )
  }
  return (
    <FormProvider {...signupForm}>
      <form
        className='flex flex-col gap-3'
        onSubmit={signupForm.handleSubmit(onSubmit)}
      >
        <Link to={`?${AUTH_KEY}=${AUTH_PATHS.signup}`}>
          <ArrowUpIcon className='-rotate-90' />
        </Link>
        <Controller
          name='avatar'
          control={signupForm.control}
          render={({ field }) => (
            <div className='flex items-center gap-3'>
              <label htmlFor=''>Profile photo</label>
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
                            className='mx-auto'
                            size='x-large'
                            src={src}
                            alt='Upload'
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

        <div className='flex items-center gap-3'>
          <FormInput name='firstName' label='First Name' placeholder='John' />
          <FormInput name='lastName' label='Last Name' placeholder='Doe' />
        </div>
        <Button color='secondary' type='submit' isLoading={loading}>
          Signup
        </Button>
      </form>
    </FormProvider>
  )
}
