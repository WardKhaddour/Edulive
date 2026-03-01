import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { CourseType } from 'src/modules/course/infrastructure/graphql/types/course.type'
import { UserType } from 'src/modules/user/infrastructure/graphql/types/user.type'

@ObjectType()
export class ReviewType {
  @Field(() => GqlId)
  id: ID

  @Field(() => UserType)
  user: UserType

  @Field(() => CourseType)
  course: CourseType

  @Field()
  rating: number

  @Field({ nullable: true })
  comment?: string
}
