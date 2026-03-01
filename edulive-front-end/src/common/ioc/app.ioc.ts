import { GraphQLClient } from '../graphql/client'
import { SerializeToFormData } from '../graphql/serializers/serialize-to-form-data'
import { useCache } from '../services/cache.service'
import { DateService } from '../services/date.service'
import { NotificationService } from '../services/notification.service'
import { StorageService } from '../services/storage.service'
import { TokenService } from '../services/token.service'

export const cacheService = useCache
export const storageService = new StorageService()
export const tokenService = new TokenService(storageService)
export const dateService = new DateService()
export const notificationService = new NotificationService()
export const serializeToFromData = new SerializeToFormData()
export const graphQLClient = new GraphQLClient(
  tokenService,
  serializeToFromData,
)
