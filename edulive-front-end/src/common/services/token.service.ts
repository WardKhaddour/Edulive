import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
} from '@/common/constants/storage-keys'
import { IStorageService } from '@/common/services/storage.service'

export interface ITokenService {
  getAccessToken(): string
  getRefreshToken(): string
  setAccessToken(token?: string): void
  setRefreshToken(token?: string): void
  clearAccessToken(): void
  clearRefreshToken(): void
  clearTokens(): void
}

export class TokenService implements ITokenService {
  constructor(private readonly storageService: IStorageService) {}
  getAccessToken(): string {
    return this.storageService.getItem<string>(ACCESS_TOKEN_KEY) || ''
  }
  getRefreshToken(): string {
    return this.storageService.getItem<string>(REFRESH_TOKEN_KEY) || ''
  }
  setAccessToken(token?: string): void {
    if (!token) {
      return
    }
    return this.storageService.setItem(ACCESS_TOKEN_KEY, token)
  }
  setRefreshToken(token?: string): void {
    if (!token) {
      return
    }
    return this.storageService.setItem(REFRESH_TOKEN_KEY, token)
  }
  clearAccessToken(): void {
    return this.storageService.removeItem(ACCESS_TOKEN_KEY)
  }
  clearRefreshToken(): void {
    return this.storageService.removeItem(REFRESH_TOKEN_KEY)
  }
  clearTokens(): void {
    this.clearAccessToken()
    this.clearRefreshToken()
  }
}
