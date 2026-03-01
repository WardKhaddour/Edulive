import { QueryClient } from '@tanstack/react-query'
import { GraphQLError } from '../graphql/error/graphql-error'
import { notificationService } from '../ioc/app.ioc'

const handleError = (err: GraphQLError) => {
  const errors = err?.extensions?.originalError?.message || err.message
  if (Array.isArray(errors)) {
    errors.forEach(notificationService.error)
  } else {
    notificationService.error(errors)
  }
}

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      throwOnError(err) {
        if (err instanceof GraphQLError) {
          handleError(err)
        }
        return false
      },
    },
    mutations: {
      onError(err) {
        if (err instanceof GraphQLError) {
          handleError(err)
        }
      },
    },
  },
})

export default client
