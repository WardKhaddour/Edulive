import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { UserType } from 'src/modules/user/infrastructure/graphql/types/user.type'
import { CourseType } from 'src/modules/course/infrastructure/graphql/types/course.type'

@ObjectType()
export class ReportType {
  @Field(() => GqlId)
  id: ID

  @Field(() => UserType)
  user: UserType

  @Field(() => CourseType)
  course: CourseType

  @Field()
  message: string

  @Field()
  createdAt: Date
}
