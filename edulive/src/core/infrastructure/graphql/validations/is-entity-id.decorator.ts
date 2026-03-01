import { ValidationOptions, registerDecorator } from 'class-validator'
import { EntityId } from 'src/core/constants/id'
import { validate as uuidValidate } from 'uuid'

export function IsEntityId(validationOptions?: ValidationOptions) {
  return function (obj: object, propertyName: string) {
    registerDecorator({
      name: 'isEntityId',
      target: obj.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (typeof EntityId === 'string') {
            return validateString(value)
          } else if (typeof EntityId === 'number') {
            return validateNumber(value)
          }
          return false
        },
        defaultMessage: () => 'Invalid Id',
      },
    })
  }
}

const validateString = (val: any) =>
  typeof val === 'string' && uuidValidate(val)

const validateNumber = (val: any) =>
  typeof val === 'number' && Number.isInteger(val) && val > 0
