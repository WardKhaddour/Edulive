import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Repository } from 'typeorm'
import { LiveLesson as LiveLessonModel } from '../../domain/models/live-lesson.model'
import { LiveLessonRepository } from '../../domain/repositories/live-lesson.repository.abstract'
import { LiveLesson } from '../entities/live-lesson.entity'

export class LiveLessonRepositoryImpl extends LiveLessonRepository {
  constructor(
    @InjectRepository(LiveLesson)
    private readonly liveLessonRepository: Repository<LiveLesson>,
  ) {
    super()
  }
  async findAll(where?: Record<string, any>): Promise<LiveLessonModel[]> {
    return this.liveLessonRepository.find({
      relations: { liveCourse: true },
      where,
    })
  }

  async findById(id: ID): Promise<LiveLessonModel | null> {
    return this.liveLessonRepository.findOne({
      where: { id },
      relations: {
        liveCourse: true,
      },
    })
  }

  async find(where: Record<string, any>): Promise<LiveLessonModel | null> {
    return this.liveLessonRepository.findOne({
      where,
      relations: {
        liveCourse: true,
      },
    })
  }

  async add(
    record: Omit<LiveLesson, 'id' | 'order'>,
  ): Promise<LiveLessonModel> {
    const liveLesson = this.liveLessonRepository.create({
      ...record,
    })
    return this.liveLessonRepository.save(liveLesson)
  }

  async update(
    id: ID,
    record: Partial<Omit<LiveLessonModel, 'id'>>,
  ): Promise<LiveLessonModel | null> {
    const liveLessonToUpdate = await this.liveLessonRepository.preload({
      id,
      ...record,
    })
    if (!liveLessonToUpdate) {
      throw new Error(`LiveLesson with ID ${id} not found`)
    }

    return this.liveLessonRepository.save(liveLessonToUpdate)
  }

  async delete(id: ID): Promise<LiveLessonModel | null> {
    const liveLesson = await this.liveLessonRepository.findOne({
      where: { id },
    })
    if (!liveLesson) {
      throw new Error(`LiveLesson with ID ${id} not found`)
    }
    await this.liveLessonRepository.remove(liveLesson)
    return liveLesson
  }
}
