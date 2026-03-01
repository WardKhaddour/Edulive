import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { Lesson as LessonModel } from '../../domain/models/lesson.model'
import { LessonRepository } from '../../domain/repositories/lesson.repository.abstract'
import { Lesson } from '../entities/lesson.entity'

export class LessonRepositoryImpl extends LessonRepository {
  constructor(
    @InjectRepository(Lesson)
    private readonly lessonRepository: Repository<Lesson>,
  ) {
    super()
  }
  async findAll(): Promise<LessonModel[]> {
    return this.lessonRepository.find()
  }

  async findById(id: ID): Promise<LessonModel | null> {
    return this.lessonRepository.findOne({ where: { id } })
  }

  async find(where: Record<string, any>): Promise<LessonModel | null> {
    return this.lessonRepository.findOne({ where })
  }

  async add(record: Omit<Lesson, 'id' | 'order'>): Promise<LessonModel> {
    const maxOrder = record.folder.lessons.reduce(
      (max, lesson) => Math.max(max, lesson.order + 1),
      0,
    )

    const lesson = this.lessonRepository.create({
      ...record,
      order: maxOrder || 0,
    })
    return this.lessonRepository.save(lesson)
  }

  async update(
    id: ID,
    record: Partial<Omit<LessonModel, 'id'>>,
  ): Promise<LessonModel | null> {
    const lessonToUpdate = await this.lessonRepository.preload({
      id,
      ...record,
    })
    if (!lessonToUpdate) {
      throw new Error(`Lesson with ID ${id} not found`)
    }

    return this.lessonRepository.save(lessonToUpdate)
  }

  async delete(id: ID): Promise<LessonModel | null> {
    const lesson = await this.lessonRepository.findOne({ where: { id } })
    if (!lesson) {
      throw new Error(`Lesson with ID ${id} not found`)
    }
    await this.lessonRepository.remove(lesson)
    return lesson
  }
}
