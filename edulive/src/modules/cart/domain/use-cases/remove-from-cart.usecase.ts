import { Injectable } from '@nestjs/common'
import { NotFoundException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { CartRepository } from '../repositories/cart.repository.abstract'

@Injectable()
export class RemoveFromCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(courseId: ID, userId: ID) {
    const cart = await this.cartRepository.find({ userId })
    if (!cart) {
      throw new NotFoundException()
    }

    const updatedCart = {
      ...cart,
      courses: [...cart.courses.filter(course => course.id !== courseId)],
    }
    return this.cartRepository.update(cart.id, updatedCart)
  }
}
