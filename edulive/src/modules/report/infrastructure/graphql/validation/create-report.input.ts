import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsString, Length } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class CreateReportInput {
  @IsEntityId()
  @Field(() => GqlId)
  courseId: ID

  @IsString()
  @Length(10)
  @Field()
  message: string
}
