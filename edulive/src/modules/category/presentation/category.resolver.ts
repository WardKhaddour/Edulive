import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'

import { AppendUrl } from 'src/core/infrastructure/interceptors/append-url.interceptor'
import { CreateCategoryUseCase } from '../domain/use-cases/create-category.usecase'
import { DeleteCategoryUseCase } from '../domain/use-cases/delete-category.usecase'
import { GetCategoriesUseCase } from '../domain/use-cases/get-categories.usecase'
import { UpdateCategoryUseCase } from '../domain/use-cases/update-category.usecase'
import { CategoryType } from '../infrastructure/graphql/types/category.type'
import { CreateCategoryInput } from '../infrastructure/graphql/validation/create-category.input'
import { DeleteCategoryInput } from '../infrastructure/graphql/validation/delete-category.input'
import { UpdateCategoryInput } from '../infrastructure/graphql/validation/update-category.input'

@Resolver()
export class CategoryResolver {
  constructor(
    private readonly getCategoriesUseCase: GetCategoriesUseCase,
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
  ) {}

  @AppendUrl('icon')
  @Query(() => [CategoryType])
  categories() {
    return this.getCategoriesUseCase.execute()
  }

  @AppendUrl('icon')
  @UseAuthGuard(Role.ADMIN)
  @Mutation(() => CategoryType)
  createCategory(@Args('categoryData') category: CreateCategoryInput) {
    return this.createCategoryUseCase.execute(category)
  }

  @AppendUrl('icon')
  @UseAuthGuard(Role.ADMIN)
  @Mutation(() => CategoryType, { nullable: true })
  updateCategory(@Args('categoryData') category: UpdateCategoryInput) {
    const { id, ...rest } = category
    return this.updateCategoryUseCase.execute(id, rest)
  }

  @UseAuthGuard(Role.ADMIN)
  @Mutation(() => CategoryType, { nullable: true })
  deleteCategory(@Args('categoryData') { id }: DeleteCategoryInput) {
    return this.deleteCategoryUseCase.execute(id)
  }
}
