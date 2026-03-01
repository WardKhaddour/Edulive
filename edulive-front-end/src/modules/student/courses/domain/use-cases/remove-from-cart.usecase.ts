import { IGraphQLClient } from '@/common/graphql/client'
import { ID } from '@/common/types/id.type'
import { REMOVE_FROM_CART } from '../mutations/remove-from-cart.mutation'

export interface IRemoveFromCartUseCase {
  execute(courseId: ID): Promise<void>
}

export class RemoveFromCartUseCase implements IRemoveFromCartUseCase {
  constructor(private readonly client: IGraphQLClient) {}
  async execute(courseId: ID): Promise<void> {
    await this.client.authorize().request(REMOVE_FROM_CART, { courseId })
    return
  }
}
