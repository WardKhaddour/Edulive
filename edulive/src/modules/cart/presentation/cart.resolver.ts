import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { ID } from 'src/core/types/id'
import { AddToCartUseCase } from '../domain/use-cases/add-to-cart.usecase'
import { ClearCartUseCase } from '../domain/use-cases/clear-cart.usecase'
import { GetCartUseCase } from '../domain/use-cases/get-cart.usecase'
import { RemoveFromCartUseCase } from '../domain/use-cases/remove-from-cart.usecase'
import { CartType } from '../infrastructure/graphql/types/cart.type'
import { UpdateCartInput } from '../infrastructure/graphql/validation/update-cart.input'

@Resolver()
export class CartResolver {
  constructor(
    private readonly getCartUseCase: GetCartUseCase,
    private readonly addToCartUseCase: AddToCartUseCase,
    private readonly removeFromCartCase: RemoveFromCartUseCase,
    private readonly clearCartCase: ClearCartUseCase,
  ) {}

  @UseAuthGuard([Role.USER])
  @Query(() => CartType, { nullable: true })
  async cart(@CurrentUser() userId: ID) {
    return this.getCartUseCase.execute(userId)
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => CartType)
  async addToCart(
    @Args('cart') cart: UpdateCartInput,
    @CurrentUser() userId: ID,
  ) {
    return this.addToCartUseCase.execute(cart.courseId, userId)
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => CartType)
  async removeFromCart(
    @Args('cart') cart: UpdateCartInput,
    @CurrentUser() userId: ID,
  ) {
    return this.removeFromCartCase.execute(cart.courseId, userId)
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => CartType)
  async clearCart(@CurrentUser() userId: ID) {
    return this.clearCartCase.execute(userId)
  }
}
