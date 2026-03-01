import { Field, ID as GqlId, InputType } from '@nestjs/graphql'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsEntityId } from 'src/core/infrastructure/graphql/validations/is-entity-id.decorator'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { ID } from 'src/core/types/id'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class UpdateCategoryInput {
  @IsEntityId()
  @Field(() => GqlId)
  id: ID

  @Field({ nullable: true })
  name?: string

  @Field(() => FileUpload, { nullable: true })
  @IsFile({ always: false, mimetype: 'IMAGE' })
  icon?: File
}
