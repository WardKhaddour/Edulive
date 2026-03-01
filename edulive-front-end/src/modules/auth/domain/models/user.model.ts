import { ID } from '@/common/types/id.type'

export type User = {
  id: ID
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  avatar: string[]
  role: string
  description: string
  emailVerified: boolean
  phoneVerified: boolean
  twoFaEnabled: boolean
  isTeacher: boolean
}
