import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { ADD_TO_CART } from '../mutations/add-to-cart.mutation'

export interface IAddToCartUseCase {
  execute(courseId: ID): Promise<void>
}

export class AddToCartUseCase implements IAddToCartUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(courseId: ID): Promise<void> {
    await this.client.authorize().request(ADD_TO_CART, { courseId })
    return
  }
}
