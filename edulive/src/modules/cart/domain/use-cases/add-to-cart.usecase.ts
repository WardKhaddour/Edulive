import { Injectable } from '@nestjs/common'
import { UnauthorizedException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { ID } from 'src/core/types/id'
import { AuthUserDataUseCase } from 'src/modules/auth/domain/use-cases/auth-user-data.usecase'
import { GetCourseUseCase } from 'src/modules/course/domain/use-cases/get-course.usecase'
import { CartRepository } from '../repositories/cart.repository.abstract'

@Injectable()
export class AddToCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly getCourseUseCase: GetCourseUseCase,
    private readonly getUserDataUseCase: AuthUserDataUseCase,
  ) {}

  async execute(courseId: ID, userId: ID) {
    let cart = await this.cartRepository.find({ userId })
    if (!cart) {
      const user = await this.getUserDataUseCase.execute(userId)
      if (!user) {
        throw new UnauthorizedException()
      }
      cart = await this.cartRepository.add({
        user,
        courses: [],
      })
    }
    if (cart?.courses.some(course => course.id === courseId)) {
      return cart
    }
    const course = await this.getCourseUseCase.execute(courseId)

    const updatedCart = {
      ...cart,
      courses: [...cart.courses, course],
    }
    return this.cartRepository.update(cart.id, updatedCart)
  }
}
