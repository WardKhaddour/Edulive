import { Injectable } from '@nestjs/common'
import { ConflictException } from 'src/core/infrastructure/exceptions/http.exceptions'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { CreateCategoryDto } from '../dtos/create-category.dto'
import { Category } from '../models/category.model'
import { CategoryRepository } from '../repositories/category.repository.abstract'

@Injectable()
export class CreateCategoryUseCase {
  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly storageService: StorageService,
  ) {}
  async execute(category: CreateCategoryDto): Promise<Category> {
    const existingCategory = await this.categoryRepository.find({
      name: category.name,
    })
    if (existingCategory) {
      throw new ConflictException(
        `Category with ${category.name} name already exists`,
      )
    }
    const iconPath = await this.storageService.uploadFile(category.icon)

    return this.categoryRepository.add({
      name: category.name,
      icon: iconPath,
    })
  }
}
