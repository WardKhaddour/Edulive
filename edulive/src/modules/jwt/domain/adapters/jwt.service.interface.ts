import { ID } from 'src/core/types/id'

export type JwtVerificationPayload = {
  userId: ID
  iat: number
  exp: number
}

type Tokens = {
  accessToken: string
  refreshToken: string
}

export interface IJwtService {
  generateTokens: (data: { userId: ID }) => Promise<Tokens>
  refreshAccessToken: (refreshToken: string) => Promise<{ userId: ID } & Tokens>
  verifyAccessToken: (accessToken: string) => Promise<JwtVerificationPayload>
}
