import { Field, InputType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class RegisterInCourseInput {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsEntityId()
  courseId?: ID
}
