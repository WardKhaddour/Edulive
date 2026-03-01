import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Cart as CartModel } from '../../domain/models/cart.model'
import { CartRepository } from '../../domain/repositories/cart.repository.abstract'
import { Cart } from '../entities/cart.entity'

export class CartRepositoryImpl extends CartRepository {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,
  ) {
    super()
  }
  findAll(): Promise<CartModel[]> {
    return this.cartRepository.find({
      relations: {
        courses: true,
      },
    })
  }

  find(where: Record<string, any>): Promise<CartModel | null> {
    return this.cartRepository.findOne({
      where,
      relations: { courses: { author: true, categories: true }, user: true },
    })
  }

  findById(id: ID): Promise<CartModel | null> {
    return this.cartRepository.findOne({
      where: { id },
      relations: { courses: { author: true, categories: true }, user: true },
    })
  }

  async add(record: Omit<CartModel, 'id'>) {
    const cartCart = this.cartRepository.create(record)

    return this.cartRepository.save(cartCart)
  }
  async update(
    id: ID,
    record: Partial<Omit<CartModel, 'id'>>,
  ): Promise<CartModel | null> {
    const cartCartToUpdate = await this.cartRepository.preload({
      id,
      ...record,
    })
    if (!cartCartToUpdate) {
      throw new Error(`Cart with ID ${id} not found`)
    }

    return this.cartRepository.save(cartCartToUpdate)
  }

  async delete(id: ID): Promise<CartModel | null> {
    const cartCartToDelete = await this.cartRepository.findOne({
      where: { id },
    })
    if (!cartCartToDelete) {
      throw new Error(`Cart with ID ${id} not found`)
    }

    await this.cartRepository.remove(cartCartToDelete)
    return cartCartToDelete
  }
}
