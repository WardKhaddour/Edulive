import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { UserType } from 'src/modules/user/infrastructure/graphql/types/user.type'
import { PopulatedCourseType } from 'src/modules/course/infrastructure/graphql/types/course.type'

@ObjectType()
export class CartType {
  @Field(() => GqlId)
  id: ID
  @Field()
  user: UserType
  @Field(() => [PopulatedCourseType])
  courses: PopulatedCourseType[]
}
