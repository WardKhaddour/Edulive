import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo'
import { Module } from '@nestjs/common'
import {
  GraphQLModule as NestGraphQLModule,
  Query,
  Resolver,
} from '@nestjs/graphql'
import { join } from 'path'

@Resolver()
class RootResolver {
  @Query(() => String)
  hello() {
    return 'Hello, World!'
  }
}

@Module({
  imports: [
    NestGraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src', 'schema.gql'), 
    }),
  ],
  providers: [RootResolver],
})
export class GraphQLModule {}
