import { Field, ID, InputType } from '@nestjs/graphql'
import { IsOptional, IsString } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'

@InputType()
export class CoursesFilter {
  @IsEntityId({ each: true, always: false })
  @Field(() => [ID], { nullable: true })
  categories?: string[] = []

  @IsEntityId({ always: false })
  @IsOptional()
  @Field(() => ID, { nullable: true })
  author?: string

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  search?: string
}
