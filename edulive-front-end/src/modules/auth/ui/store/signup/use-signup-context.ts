import { useContext } from 'react'
import { SignupContext } from './signup-provider'

export const useSignupContext = () => {
  const context = useContext(SignupContext)

  if (!context) {
    throw new Error('useSignupContext was used outside Signup Context Provider')
  }
  return {
    setValues: context.setValues,
    getValues: context.getValues,
  }
}
