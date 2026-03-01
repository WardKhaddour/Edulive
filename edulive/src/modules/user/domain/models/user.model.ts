import { ID } from 'src/core/types/id'
import { Report } from 'src/modules/report/domain/models/report.model'

export enum Role {
  ADMIN = 'admin',
  USER = 'user',
}

export class User {
  id: ID
  firstName: string
  lastName: string
  email: string
  password: string
  phoneNumber: string
  createdAt?: Date
  updatedAt?: Date
  description?: string
  avatar: string[]
  role?: Role
  passwordChangedAt?: Date
  passwordRetryInterval?: Date
  tryLoginAttempts?: number
  emailVerified?: boolean
  phoneVerified?: boolean
  isActive?: boolean
  isTeacher?: boolean
  resetPasswordToken?: string
  resetPasswordTokenExpiration?: Date
  verifyEmailToken?: string
  verifyEmailTokenExpiration?: Date
  verifyPhoneToken?: string
  verifyPhoneTokenExpiration?: Date
  twoFaEnabled?: boolean
  twoFaToken?: string
  twoFaTokenExpiration?: string
  reports?: Report[]
  website?: string
  linkedin?: string
  x?: string
  youtube?: string
}
