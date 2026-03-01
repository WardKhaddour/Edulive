export type SignupCredentialsDto = {
  email: string
  firstName: string
  lastName: string
  password: string
  phoneNumber: string
  avatar?: string | File | null
}
