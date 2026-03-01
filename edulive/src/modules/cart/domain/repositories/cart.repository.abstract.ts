import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Cart } from '../models/cart.model'

export abstract class CartRepository implements GenericRepository<Cart> {
  abstract findAll(filter?: Record<string, any> | undefined): Promise<Cart[]>
  abstract findById(id: ID): Promise<Cart | null>
  abstract find(where: Record<string, any>): Promise<Cart | null>
  abstract add(record: Omit<Cart, 'id'>, ...additional: any[]): Promise<Cart>
  abstract update(
    id: ID,
    record: Partial<Omit<Cart, 'id'>>,
  ): Promise<Cart | null>
  abstract delete(id: ID): Promise<Cart | null>
}
