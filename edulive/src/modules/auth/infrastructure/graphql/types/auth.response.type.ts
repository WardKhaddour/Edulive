import { Field, ObjectType } from '@nestjs/graphql'
import { UserType } from '../../../../user/infrastructure/graphql/types/user.type'

@ObjectType('AuthResponse')
export class AuthResponseType {
  @Field(() => UserType)
  user: UserType

  @Field()
  accessToken: string

  @Field()
  refreshToken: string
}
