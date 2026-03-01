import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsPositive } from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { ID } from 'src/core/types/id'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class UpdateCourseInput {
  @IsEntityId()
  @Field(() => GqlId)
  id: ID

  @IsOptional()
  @Field({ nullable: true })
  name?: string

  @IsOptional()
  @IsNumber({})
  @IsPositive()
  @Field({ nullable: true })
  price?: number

  @IsOptional()
  @IsEntityId({ each: true })
  @Field(() => [GqlId], { nullable: true })
  categories?: string[]

  @Field(() => FileUpload)
  @IsFile({ mimetype: 'IMAGE' })
  cover: File
}
