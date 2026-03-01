export interface IJwtConfig {
  jwtSecret: string
  jwtExpirationTime: number
  jwtRefreshSecret: string
  jwtRefreshExpirationTime: number
}
