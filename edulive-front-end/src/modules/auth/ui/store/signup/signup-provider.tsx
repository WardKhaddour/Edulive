import { createContext, useCallback, useState } from 'react'

type UserData = {
  email?: string
  phoneNumber?: string
  password?: string
  firstName?: string
  lastName?: string
  avatar?: File | string | null
}

type SignupContextValue = UserData & {
  setValues: (values: Partial<UserData>) => void
  getValues: () => UserData
}

export const SignupContext = createContext<SignupContextValue | null>(null)

type Props = {
  children: React.ReactNode
}

export const SignupProvider: React.FC<Props> = ({ children }) => {
  const [userData, setUserData] = useState<UserData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    avatar: '',
  })
  const setValues = useCallback((values: Partial<UserData>) => {
    setUserData(data => ({
      ...data,
      ...values,
    }))
  }, [])
  const getValues = useCallback(() => userData, [userData])

  return (
    <SignupContext.Provider
      value={{
        ...userData,
        setValues,
        getValues,
      }}
    >
      {children}
    </SignupContext.Provider>
  )
}
