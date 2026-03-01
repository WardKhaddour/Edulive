import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { DateScalar } from 'src/modules/course/infrastructure/graphql/types/date.scalar'

@ObjectType('LiveLesson')
export class LiveLessonType {
  @Field(() => GqlId)
  id: ID

  @Field()
  name: string

  @Field(() => DateScalar)
  date: string

  @Field(() => DateScalar)
  time: string

  @Field(() => Number)
  duration: number
}
