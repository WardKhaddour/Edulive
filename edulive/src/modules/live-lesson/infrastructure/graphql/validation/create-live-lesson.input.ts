import { Field, Float, InputType } from '@nestjs/graphql'
import { IsDate, IsNumber, IsString } from 'class-validator'
import { IsEntityId } from 'src/core/infrastructure/validation/is-entity-id.decorator'
import { ID } from 'src/core/types/id'

@InputType()
export class CreateLiveLessonInput {
  @IsString()
  @Field()
  name: string

  @IsEntityId()
  @Field()
  course: ID

  @IsDate()
  @Field(() => Date)
  date: Date

  @IsDate()
  @Field(() => Date)
  time: Date

  @IsNumber()
  @Field(() => Float)
  duration: number
}
