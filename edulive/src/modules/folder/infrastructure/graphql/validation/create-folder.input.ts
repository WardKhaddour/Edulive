import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class CreateFolderInput {
  @IsString()
  @Field()
  name: string

  @IsEntityId()
  @Field(() => GqlId)
  course: ID
}
