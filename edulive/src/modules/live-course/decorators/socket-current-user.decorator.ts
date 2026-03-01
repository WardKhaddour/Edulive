import { ExecutionContext, createParamDecorator } from '@nestjs/common'

export const SocketCurrentUser = createParamDecorator(
  (_: never, context: ExecutionContext): string | null => {
    const client = context.switchToWs().getClient()

    return client.userId || null
  },
)
