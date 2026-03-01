import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'

@ObjectType('Lesson')
export class LessonType {
  @Field(() => GqlId)
  id: ID
  @Field()
  name: string
  @Field()
  order: number
  @Field(() => [String])
  path: string[]
}
