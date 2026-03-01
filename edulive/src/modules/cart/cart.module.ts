import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from '../auth/auth.module'
import { CourseModule } from '../course/course.module'
import { CartRepository } from './domain/repositories/cart.repository.abstract'
import { AddToCartUseCase } from './domain/use-cases/add-to-cart.usecase'
import { ClearCartUseCase } from './domain/use-cases/clear-cart.usecase'
import { GetCartUseCase } from './domain/use-cases/get-cart.usecase'
import { RemoveFromCartUseCase } from './domain/use-cases/remove-from-cart.usecase'
import { Cart } from './infrastructure/entities/cart.entity'
import { CartRepositoryImpl } from './infrastructure/repositories/cart.repository'
import { CartResolver } from './presentation/cart.resolver'

@Module({
  imports: [TypeOrmModule.forFeature([Cart]), CourseModule, AuthModule],
  providers: [
    {
      provide: CartRepository,
      useClass: CartRepositoryImpl,
    },
    GetCartUseCase,
    AddToCartUseCase,
    RemoveFromCartUseCase,
    ClearCartUseCase,
    CartResolver,
  ],
  exports: [CartRepository, ClearCartUseCase],
})
export class CartModule {}
