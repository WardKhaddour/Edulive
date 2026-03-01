declare namespace Express {
  interface Request {
    userId?: string
    tokenIat?: number
  }
}
