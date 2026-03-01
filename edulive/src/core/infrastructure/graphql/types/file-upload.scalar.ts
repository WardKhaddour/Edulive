import { GraphQLError, GraphQLScalarType } from 'graphql'
import { Upload } from 'graphql-upload-minimal'
import { File } from 'src/modules/storage/domain/models/file.model'

export const FileUpload = new GraphQLScalarType({
  name: 'Upload',
  description: 'File upload scalar type',
  parseValue: value => {
    if (!(value instanceof Upload) || (!value.file && !value.promise)) {
      throw new GraphQLError('Upload value invalid. ')
    }
    if (!value.file) {
      return value.promise
    }
    const { createReadStream, mimetype, filename, encoding } = value.file
    const file = new File()
    file.createReadStream = createReadStream
    file.originalname = filename
    file.encoding = encoding
    file.mimetype = mimetype
    return file
  },
  serialize: async value => await value,
})
