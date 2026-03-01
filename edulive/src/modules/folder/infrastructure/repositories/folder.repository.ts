import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Folder as FolderModel } from '../../domain/models/folder.model'
import { FolderRepository } from '../../domain/repositories/folder.repository.abstract'
import { Folder } from '../entities/folder.entity'

export class FolderRepositoryImpl extends FolderRepository {
  constructor(
    @InjectRepository(Folder)
    private readonly folderRepository: Repository<Folder>,
  ) {
    super()
  }
  async findAll(): Promise<FolderModel[]> {
    return this.folderRepository.find({
      relations: {
        lessons: true,
      },
    })
  }

  async findById(id: ID): Promise<FolderModel | null> {
    return this.folderRepository.findOne({
      where: { id },
      relations: {
        lessons: true,
        regularCourseDetails: true,
      },
    })
  }

  async find(where: Record<string, any>): Promise<FolderModel | null> {
    return this.folderRepository.findOne({
      where,
      relations: {
        lessons: true,
        regularCourseDetails: true,
      },
    })
  }

  async add(record: Omit<Folder, 'id' | 'order'>): Promise<FolderModel> {
    const maxOrder = (record.regularCourseDetails.folders || []).reduce(
      (max, folder) => Math.max(max, folder.order + 1),
      0,
    )

    const folder = this.folderRepository.create({
      name: record.name,
      regularCourseDetails: record.regularCourseDetails,
      order: maxOrder,
      authorId: record.authorId,
      lessons: [],
    })
    return this.folderRepository.save(folder)
  }

  async update(
    id: ID,
    record: Partial<Omit<FolderModel, 'id'>>,
  ): Promise<FolderModel | null> {
    const folderToUpdate = await this.folderRepository.preload({
      id,
      ...record,
    })
    if (!folderToUpdate) {
      throw new Error(`Folder with ID ${id} not found`)
    }

    return this.folderRepository.save(folderToUpdate)
  }

  async delete(id: ID): Promise<FolderModel | null> {
    const folder = await this.folderRepository.findOne({ where: { id } })
    if (!folder) {
      throw new Error(`Folder with ID ${id} not found`)
    }
    await this.folderRepository.remove(folder)
    return folder
  }
}
