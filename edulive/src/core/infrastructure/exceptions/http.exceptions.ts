import { HttpException, HttpStatus } from '@nestjs/common'

export class BadRequestException extends HttpException {
  constructor(message?: string) {
    super(message || 'Bad Request', HttpStatus.BAD_REQUEST)
  }
}

export class UnauthorizedException extends HttpException {
  constructor(message?: string) {
    super(message || 'Unauthorized', HttpStatus.UNAUTHORIZED)
  }
}

export class PaymentRequiredException extends HttpException {
  constructor(message?: string) {
    super(message || 'Payment Required', HttpStatus.PAYMENT_REQUIRED)
  }
}

export class ForbiddenException extends HttpException {
  constructor(message?: string) {
    super(message || 'Forbidden', HttpStatus.FORBIDDEN)
  }
}

export class NotFoundException extends HttpException {
  constructor(message?: string) {
    super(message || 'Not Found', HttpStatus.NOT_FOUND)
  }
}

export class MethodNotAllowedException extends HttpException {
  constructor(message?: string) {
    super(message || 'Method Not Allowed', HttpStatus.METHOD_NOT_ALLOWED)
  }
}

export class NotAcceptableException extends HttpException {
  constructor(message?: string) {
    super(message || 'Not Acceptable', HttpStatus.NOT_ACCEPTABLE)
  }
}

export class ProxyAuthenticationRequiredException extends HttpException {
  constructor(message?: string) {
    super(
      message || 'Proxy Authentication Required',
      HttpStatus.PROXY_AUTHENTICATION_REQUIRED,
    )
  }
}

export class RequestTimeoutException extends HttpException {
  constructor(message?: string) {
    super(message || 'Request Timeout', HttpStatus.REQUEST_TIMEOUT)
  }
}

export class ConflictException extends HttpException {
  constructor(message?: string) {
    super(message || 'Conflict', HttpStatus.CONFLICT)
  }
}

export class GoneException extends HttpException {
  constructor(message?: string) {
    super(message || 'Gone', HttpStatus.GONE)
  }
}

export class LengthRequiredException extends HttpException {
  constructor(message?: string) {
    super(message || 'Length Required', HttpStatus.LENGTH_REQUIRED)
  }
}

export class PreconditionFailedException extends HttpException {
  constructor(message?: string) {
    super(message || 'Precondition Failed', HttpStatus.PRECONDITION_FAILED)
  }
}

export class PayloadTooLargeException extends HttpException {
  constructor(message?: string) {
    super(message || 'Payload Too Large', HttpStatus.PAYLOAD_TOO_LARGE)
  }
}

export class UnsupportedMediaTypeException extends HttpException {
  constructor(message?: string) {
    super(
      message || 'Unsupported Media Type',
      HttpStatus.UNSUPPORTED_MEDIA_TYPE,
    )
  }
}

export class ExpectationFailedException extends HttpException {
  constructor(message?: string) {
    super(message || 'Expectation Failed', HttpStatus.EXPECTATION_FAILED)
  }
}

export class ImATeapotException extends HttpException {
  constructor(message?: string) {
    super(message || "I'm a teapot", HttpStatus.I_AM_A_TEAPOT)
  }
}

export class UnprocessableEntityException extends HttpException {
  constructor(message?: string) {
    super(message || 'Unprocessable Entity', HttpStatus.UNPROCESSABLE_ENTITY)
  }
}

export class FailedDependencyException extends HttpException {
  constructor(message?: string) {
    super(message || 'Failed Dependency', HttpStatus.FAILED_DEPENDENCY)
  }
}

export class PreconditionRequiredException extends HttpException {
  constructor(message?: string) {
    super(message || 'Precondition Required', HttpStatus.PRECONDITION_REQUIRED)
  }
}

export class TooManyRequestsException extends HttpException {
  constructor(message?: string) {
    super(message || 'Too Many Requests', HttpStatus.TOO_MANY_REQUESTS)
  }
}

export class InternalServerErrorException extends HttpException {
  constructor(message?: string) {
    super(message || 'Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
  }
}

export class NotImplementedException extends HttpException {
  constructor(message?: string) {
    super(message || 'Not Implemented', HttpStatus.NOT_IMPLEMENTED)
  }
}

export class BadGatewayException extends HttpException {
  constructor(message?: string) {
    super(message || 'Bad Gateway', HttpStatus.BAD_GATEWAY)
  }
}

export class ServiceUnavailableException extends HttpException {
  constructor(message?: string) {
    super(message || 'Service Unavailable', HttpStatus.SERVICE_UNAVAILABLE)
  }
}

export class GatewayTimeoutException extends HttpException {
  constructor(message?: string) {
    super(message || 'Gateway Timeout', HttpStatus.GATEWAY_TIMEOUT)
  }
}

export class HTTPVersionNotSupportedException extends HttpException {
  constructor(message?: string) {
    super(
      message || 'HTTP Version Not Supported',
      HttpStatus.HTTP_VERSION_NOT_SUPPORTED,
    )
  }
}
