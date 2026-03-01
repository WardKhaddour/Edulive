import { Field, ID as GqlId, ObjectType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { LessonType } from 'src/modules/lesson/infrastructure/graphql/types/lesson.type'

@ObjectType('Folder')
export class FolderType {
  @Field(() => GqlId)
  id: ID
  @Field()
  name: string
  @Field()
  order: number
  @Field(() => [LessonType], { nullable: true })
  lessons: LessonType[]
}
