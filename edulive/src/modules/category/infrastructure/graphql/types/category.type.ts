import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'

@ObjectType('Category')
export class CategoryType {
  @Field(() => GqlId)
  id: ID
  @Field()
  name: string
  @Field(() => [String])
  icon: string[]
}
