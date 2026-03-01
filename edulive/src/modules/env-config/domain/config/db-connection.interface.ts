export interface IDbConnection {
  databaseHost: string
  databasePort: number
  databaseUser: string
  databasePassword: string
  databaseName: string
  databaseSynchronize: boolean
}
