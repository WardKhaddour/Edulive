import { Field, InputType } from '@nestjs/graphql'
import {
  IsEmail,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUrl,
} from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class BecomeTeacherInput {
  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  firstName?: string

  @IsString()
  @IsOptional()
  @Field(() => String, { nullable: true })
  lastName?: string

  @IsEmail()
  @IsOptional()
  @Field(() => String, { nullable: true })
  email?: string

  @IsPhoneNumber()
  @IsOptional()
  @Field(() => String, { nullable: true })
  phoneNumber?: string

  @Field(() => FileUpload, { nullable: true })
  @IsOptional()
  @IsFile({ mimetype: 'IMAGE' })
  avatar?: File

  @IsString()
  @IsOptional()
  @Field(() => String)
  description: string

  @IsUrl()
  @IsOptional()
  @Field(() => String, { nullable: true })
  website?: string

  @IsUrl()
  @IsOptional()
  @Field(() => String, { nullable: true })
  youtube?: string

  @IsUrl()
  @IsOptional()
  @Field(() => String, { nullable: true })
  linkedin?: string

  @IsUrl()
  @IsOptional()
  @Field(() => String, { nullable: true })
  x?: string
}
