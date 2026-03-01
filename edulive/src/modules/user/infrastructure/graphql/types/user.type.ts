import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'

@ObjectType('User')
export class UserType {
  @Field(() => GqlId)
  id: ID
  @Field()
  firstName: string
  @Field()
  lastName: string
  @Field()
  email: string
  @Field()
  phoneNumber: string
  @Field()
  role: string
  @Field(() => String, { nullable: true })
  website: string
  @Field(() => String, { nullable: true })
  linkedin: string
  @Field(() => String, { nullable: true })
  x: string
  @Field(() => String, { nullable: true })
  youtube: string
  @Field(() => Boolean)
  isTeacher: boolean
  @Field(() => [String])
  avatar: string[]
  @Field({ nullable: true })
  description?: string
  @Field(() => Boolean, { nullable: true })
  emailVerified?: boolean
  @Field(() => Boolean, { nullable: true })
  phoneVerified?: boolean
  @Field(() => Boolean, { nullable: true })
  twoFaEnabled?: boolean
}
