import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class DeleteCategoryInput {
  @IsEntityId()
  @Field(() => GqlId)
  id: ID
}
