import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class CreateCategoryInput {
  @Field()
  @IsString()
  name: string

  @Field(() => FileUpload)
  @IsFile({ mimetype: 'IMAGE' })
  icon: File
}
