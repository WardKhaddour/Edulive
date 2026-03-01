import { IGraphQLClient } from '@/common/graphql/client'
import { BUY_CART } from '../mutations/buy-cart.mutation'

export interface IBuyCartUseCase {
  execute(): Promise<void>
}

export class BuyCartUseCase implements IBuyCartUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(): Promise<void> {
    await this.client.authorize().request(BUY_CART)
    return
  }
}
