import { ID } from '@/common/types/id.type'

export type UserResponse = {
  id: ID
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  avatar: string[]
  role: 'user' | 'teacher' | 'admin'
  description: string
  emailVerified: boolean
  phoneVerified: boolean
  twoFaEnabled: boolean
  isTeacher: boolean
}

export type AuthResponseDto = {
  accessToken: string
  refreshToken: string
  user: UserResponse
}

export type LoginResponseDto = {
  login: AuthResponseDto
}

export type SignupResponseDto = {
  register: AuthResponseDto
}

export type UserDataResponseDto = {
  userData: UserResponse
}
