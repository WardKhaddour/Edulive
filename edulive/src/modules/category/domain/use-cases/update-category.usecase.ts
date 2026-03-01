import { ConflictException, Injectable } from '@nestjs/common'
import { StorageService } from 'src/modules/storage/infrastructure/services/file-system.storage'
import { UpdateCategoryDto } from '../dtos/update-category.dto'
import { CategoryRepository } from '../repositories/category.repository.abstract'
import { ID } from 'src/core/types/id'

@Injectable()
export class UpdateCategoryUseCase {
  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly storageService: StorageService,
  ) {}
  async execute(id: ID, category: UpdateCategoryDto) {
    const existingCategory = await this.categoryRepository.find({
      name: category.name,
    })

    if (existingCategory && existingCategory.id !== id) {
      throw new ConflictException(
        `Category with ${category.name} name already exists`,
      )
    }

    const iconPath = category.icon
      ? await this.storageService.uploadFile(category.icon)
      : []

    return this.categoryRepository.update(id, {
      name: category.name,
      icon: iconPath,
    })
  }
}
