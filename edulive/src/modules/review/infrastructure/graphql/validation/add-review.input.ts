import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/validation/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class AddReviewInput {
  @IsEntityId()
  @Field(() => GqlId)
  courseId: ID

  @IsString()
  @IsOptional()
  @Field()
  comment?: string

  @IsNumber()
  @Min(1)
  @Max(5)
  @Field()
  rating: number
}
