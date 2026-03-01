import { Field, InputType } from '@nestjs/graphql'
import { IsStrongPassword } from 'class-validator'
import { IsEmailOrPhoneNumber } from '../../validation/email-or-phone-number-constraint'

@InputType()
export class LoginInput {
  @IsEmailOrPhoneNumber()
  @Field()
  identifier: string

  @IsStrongPassword()
  @Field()
  password: string
}
