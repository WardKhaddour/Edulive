import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { CartRepository } from '../repositories/cart.repository.abstract'
import { ID } from 'src/core/types/id'

@Injectable()
export class ClearCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: ID) {
    const cart = await this.cartRepository.find({ userId })
    if (!cart) {
      throw new NotFoundException()
    }

    const updatedCart = {
      ...cart,
      courses: [],
    }
    return this.cartRepository.update(cart.id, updatedCart)
  }
}
