import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class UpdateFolderInput {
  @IsEntityId()
  @Field(() => GqlId)
  id: ID

  @Field(() => GqlId)
  course: string

  @Field()
  name: string
}
