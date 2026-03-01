import { Field, ObjectType } from '@nestjs/graphql'
import { UserType } from 'src/modules/user/infrastructure/graphql/types/user.type'
import { CourseType } from 'src/modules/course/infrastructure/graphql/types/course.type'

@ObjectType()
export class EnrollmentType {
  @Field(() => CourseType)
  course?: CourseType

  @Field(() => UserType)
  user: UserType
}
