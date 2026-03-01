type ErrorExtension = {
  code: string
  originalError: {
    message: string[] | string
    error: string
    statusCode: number
  }
}

export class GraphQLError extends Error {
  constructor(
    public extensions: ErrorExtension,
    message: string,
  ) {
    super(message)
    this.name = this.constructor.name
  }
}
