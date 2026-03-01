import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsEntityId } from 'src/core/infrastructure/validation/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class DeleteReviewInput {
  @IsEntityId()
  @Field(() => GqlId)
  reviewId: ID
}
