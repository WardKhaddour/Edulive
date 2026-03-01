import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/validation/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class UpdateReviewInput {
  @IsEntityId()
  @Field(() => GqlId)
  reviewId: ID

  @IsString()
  @IsOptional()
  @Field()
  comment?: string

  @IsNumber()
  @IsOptional()
  @Field()
  rating?: number
}
