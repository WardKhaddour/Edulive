import { ExecutionContext, createParamDecorator } from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'

export const CurrentUser = createParamDecorator(
  (_: never, context: ExecutionContext): string | null => {
    const gqlContext = GqlExecutionContext.create(context)
    const { req } = gqlContext.getContext()
    return req.userId || null
  },
)
