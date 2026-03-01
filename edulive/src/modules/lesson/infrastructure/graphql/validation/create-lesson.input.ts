import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { ID } from 'src/core/types/id'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class CreateLessonInput {
  @IsString()
  @Field()
  name: string

  @IsEntityId()
  @Field()
  folder: ID

  @Field(() => FileUpload)
  @IsFile({ mimetype: ['VIDEO', 'WORD', 'PDF', 'IMAGE'] })
  file: File
}
