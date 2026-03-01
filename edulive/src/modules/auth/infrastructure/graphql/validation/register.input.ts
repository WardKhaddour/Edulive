import { Field, InputType } from '@nestjs/graphql'
import {
  IsEmail,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
} from 'class-validator'
import { FileUpload } from 'src/core/infrastructure/graphql/types/file-upload.scalar'
import { IsFile } from 'src/core/infrastructure/graphql/validations/is-file.decorator'
import { File } from 'src/modules/storage/domain/models/file.model'

@InputType()
export class RegisterInput {
  @IsString()
  @Field()
  firstName: string

  @IsString()
  @Field()
  lastName: string

  @IsEmail()
  @Field()
  email: string

  @IsStrongPassword()
  @Field()
  password: string

  @IsPhoneNumber()
  @Field()
  phoneNumber: string

  @Field(() => FileUpload, { nullable: true })
  @IsOptional()
  @IsFile({ mimetype: 'IMAGE' })
  avatar?: File
}
