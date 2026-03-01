import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { AuthModule } from '../auth/auth.module'
import { EnvConfigModule } from '../env-config/env-config.module'
import { StorageModule } from '../storage/storage.module'
import { CategoryRepository } from './domain/repositories/category.repository.abstract'
import { CreateCategoryUseCase } from './domain/use-cases/create-category.usecase'
import { DeleteCategoryUseCase } from './domain/use-cases/delete-category.usecase'
import { GetCategoriesUseCase } from './domain/use-cases/get-categories.usecase'
import { UpdateCategoryUseCase } from './domain/use-cases/update-category.usecase'
import { Category } from './infrastructure/entities/category.entity'
import { CategoryRepositoryImpl } from './infrastructure/repositories/category.repository'
import { CategoryResolver } from './presentation/category.resolver'

@Module({
  imports: [
    TypeOrmModule.forFeature([Category]),
    AuthModule,
    StorageModule,
    EnvConfigModule,
  ],
  providers: [
    {
      provide: CategoryRepository,
      useClass: CategoryRepositoryImpl,
    },
    GetCategoriesUseCase,
    CreateCategoryUseCase,
    UpdateCategoryUseCase,
    DeleteCategoryUseCase,
    CategoryResolver,
  ],
  exports: [CategoryRepository],
})
export class CategoryModule {}
