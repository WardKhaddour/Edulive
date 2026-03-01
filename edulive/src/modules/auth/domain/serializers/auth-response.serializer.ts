/* eslint-disable @typescript-eslint/no-unused-vars */
import { User } from 'src/modules/user/domain/models/user.model'
import { AuthReturnDto } from '../dtos/auth-return.usecase.dto'

export function serializeUser(user: User): AuthReturnDto {
  const {
    password,
    createdAt,
    updatedAt,
    tryLoginAttempts,
    passwordRetryInterval,
    passwordChangedAt,
    resetPasswordToken,
    resetPasswordTokenExpiration,
    verifyEmailToken,
    verifyEmailTokenExpiration,
    verifyPhoneToken,
    verifyPhoneTokenExpiration,
    twoFaToken,
    twoFaEnabled,
    twoFaTokenExpiration,
    ...rest
  } = user
  return rest
}
