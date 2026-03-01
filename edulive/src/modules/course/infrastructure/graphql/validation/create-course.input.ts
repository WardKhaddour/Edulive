import { Field, ID, InputType } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsPositive, IsString } from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
class CourseOptionsType {
  @IsOptional()
  @IsNumber()
  @Field(() => Number)
  capacity: number
}

@InputType()
export class CreateCourseInput {
  @IsString()
  @Field()
  name: string

  @IsNumber()
  @IsPositive()
  @Field()
  price: number

  @IsEntityId({ each: true })
  @Field(() => [ID])
  categories: string[]

  @Field(() => FileUpload)
  @IsFile({ mimetype: 'IMAGE' })
  cover: File

  @IsString()
  @Field()
  description: string

  @Field(() => FileUpload)
  @IsOptional()
  @IsFile({ mimetype: 'VIDEO' })
  intro?: File

  @Field(() => CourseOptionsType, { nullable: true })
  options?: CourseOptionsType
}
