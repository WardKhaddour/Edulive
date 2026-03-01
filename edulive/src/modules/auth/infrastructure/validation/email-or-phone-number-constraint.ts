import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator'

@ValidatorConstraint({ name: 'isEmailOrPhoneNumber', async: false })
class IsEmailOrPhoneNumberConstraint implements ValidatorConstraintInterface {
  validate(identifier: string) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const phoneRegex = /^[0-9]{10}$/
    return emailRegex.test(identifier) || phoneRegex.test(identifier)
  }
  defaultMessage() {
    return 'Invalid identifier. It should be either an email or a phone number.'
  }
}

export function IsEmailOrPhoneNumber(options?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isEmailOrPhoneNumber',
      target: object.constructor,
      propertyName,
      options,
      validator: IsEmailOrPhoneNumberConstraint,
      constraints: [],
    })
  }
}
