import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { ID } from 'src/core/types/id'
import { BecomeTeacherUseCase } from '../domain/use-cases/become-teacher.usecase'
import { UserType } from '../infrastructure/graphql/types/user.type'
import { BecomeTeacherInput } from '../infrastructure/graphql/validation/become-teacher.input'

@Resolver()
export class UserResolver {
  constructor(private readonly becomeTeacherUseCase: BecomeTeacherUseCase) {}

  @UseAuthGuard([Role.USER])
  @Mutation(() => UserType)
  becomeTeacher(
    @Args('teacher') teacher: BecomeTeacherInput,
    @CurrentUser() userId: ID,
  ) {
    return this.becomeTeacherUseCase.execute(userId, teacher)
  }
}
