import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { Cart } from '../models/cart.model'
import { CartRepository } from '../repositories/cart.repository.abstract'

@Injectable()
export class GetCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}
  async execute(userId: ID): Promise<Cart | null> {
    const cart = await this.cartRepository.find({ userId })
    if (!cart?.courses) {
      return null
    }
    const courses = await Promise.all(
      cart?.courses.map(async course => ({
        ...course,
        isAddedToCart: await this.isAddedToCart(userId, course.id),
      })),
    )

    return {
      ...cart,
      courses,
    }
  }

  private async isAddedToCart(userId?: ID, courseId?: ID) {
    const cart = await this.cartRepository.find({
      userId,
    })
    if (!cart) {
      return false
    }
    const isAddedToCart = cart?.courses.find(course => course.id === courseId)
    return Boolean(isAddedToCart)
  }
}
