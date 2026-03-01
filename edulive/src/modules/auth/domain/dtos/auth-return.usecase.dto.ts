import { ID } from 'src/core/types/id'
import { Role } from 'src/modules/user/domain/models/user.model'

export interface AuthReturnDto {
  id: ID
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  description?: string | undefined
  avatar?: string[]
  role?: Role | undefined
  emailVerified?: boolean | undefined
  phoneVerified?: boolean | undefined
  isActive?: boolean | undefined
}
