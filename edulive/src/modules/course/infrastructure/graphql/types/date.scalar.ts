import { GraphQLError, GraphQLScalarType } from 'graphql'

export const DateScalar = new GraphQLScalarType({
  name: 'DateScalar',
  description: 'Date scalar type',
  parseValue: value => {
    if (!(value instanceof Date)) {
      throw new GraphQLError('Upload value invalid. ')
    }
    return value.toString()
  },
  serialize: value => value,
})
