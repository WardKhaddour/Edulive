import { Injectable, UseGuards } from '@nestjs/common'
import { AuthUserDataUseCase } from 'src/modules/auth/domain/use-cases/auth-user-data.usecase'
import { User } from 'src/modules/user/domain/models/user.model'
import { Guard } from './abstract.guard'

@Injectable()
export class RolesGuard extends Guard {
  constructor(
    private readonly roles: Role[],
    userDataUseCase: AuthUserDataUseCase,
  ) {
    super(userDataUseCase)
  }

  validate(user: User): boolean {
    const teacher = user.isTeacher && this.roles.includes(Role.TEACHER)

    return Boolean(
      user && user.role && (this.roles.includes(user.role) || teacher),
    )
  }
}

export enum Role {
  TEACHER = 'teacher',
  USER = 'user',
  ADMIN = 'admin',
}

export const UseAuthGuard = (roles: Role | Role[] = Role.USER) => {
  return UseGuards(
    RolesGuard.bind(RolesGuard, Array.isArray(roles) ? roles : [roles]),
  )
}
