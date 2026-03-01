import { ValidationOptions, registerDecorator } from 'class-validator'
import { File } from 'src/modules/storage/domain/models/file.model'

const Mimetypes = {
  IMAGE: '^image/',
  VIDEO: '^video/',
  AUDIO: '^audio/',
  PDF: '^application/pdf',
  WORD: '^application/vnd\\.openxmlformats-officedocument\\.wordprocessingml\\.document$|^application/msword',
}

interface MimetypeValidation {
  mimetype?: keyof typeof Mimetypes | (keyof typeof Mimetypes)[]
}

export function IsFile(
  validationOptions?: ValidationOptions & MimetypeValidation,
) {
  const { mimetype, ...rest } = validationOptions || {}
  return function (obj: object, propertyName: string) {
    registerDecorator({
      name: 'isFile',
      target: obj.constructor,
      propertyName: propertyName,
      options: {
        ...rest,
        message: rest?.message || 'The uploaded file is invalid',
      },
      validator: {
        validate(value: object) {
          if (value instanceof Promise) {
            return true
          }
          if (!(value instanceof File)) {
            return false
          }
          if (mimetype) {
            return Array.isArray(mimetype)
              ? mimetype.some(type =>
                  new RegExp(Mimetypes[type]).test(value.mimetype || ''),
                )
              : new RegExp(value.mimetype as keyof typeof Mimetypes).test(
                  value.mimetype || '',
                )
          }
          return true
        },
      },
    })
  }
}
