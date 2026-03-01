import { InjectRepository } from '@nestjs/typeorm'
import { ID } from 'src/core/types/id'
import { Category } from 'src/modules/category/infrastructure/entities/category.entity'
import { DataSource, In, Repository } from 'typeorm'
import { Course as CourseModel } from '../../domain/models/course.model'
import { LiveCourseDetails } from '../../domain/models/live-course-details.model'
import { CourseRepository } from '../../domain/repositories/course.repository.abstract'
import { LiveCourseDetailsRepository } from '../../domain/repositories/live-course-details.repository.abstract'
import { RegularCourseDetailsRepository } from '../../domain/repositories/regular-course-details.repository.abstract'
import { Course } from '../entities/course.entity'

export class CourseRepositoryImpl extends CourseRepository {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    private readonly regularCourseDetailsRepository: RegularCourseDetailsRepository,
    private readonly liveCourseDetailsRepository: LiveCourseDetailsRepository,
    private readonly dataSource: DataSource,
  ) {
    super()
  }
  findAll(filter?: { categories: string[] }): Promise<CourseModel[]> {
    const queryBuilder = this.courseRepository
      .createQueryBuilder('course')
      .leftJoinAndSelect('course.author', 'author')
      .leftJoinAndSelect('course.categories', 'categories')
      .leftJoinAndSelect('course.reviews', 'reviews')
      .leftJoinAndSelect('course.liveCourseDetails', 'liveCourseDetails')
      .leftJoinAndSelect('course.regularCourseDetails', 'regularCourseDetails')

    if (filter?.categories && filter.categories.length > 0) {
      queryBuilder.andWhere('categories.id IN (:...categories)', {
        categories: filter.categories,
      })
    }

    return queryBuilder.getMany()
  }

  find(where: Record<string, any>): Promise<CourseModel | null> {
    return this.courseRepository.findOne({
      where,
      relations: {
        author: true,
        categories: true,
        reviews: { user: true, course: true },
        liveCourseDetails: true,
        regularCourseDetails: { folders: { lessons: true } },
        enrollments: { user: true },
      },
    })
  }

  findById(id: ID): Promise<CourseModel | null> {
    return this.courseRepository.findOne({
      where: { id },
      relations: {
        author: true,
        categories: true,
        reviews: { user: true, course: true },
        liveCourseDetails: true,
        regularCourseDetails: { folders: { lessons: true } },
        enrollments: { user: true },
      },
    })
  }

  async add(
    record: Omit<CourseModel, 'id'>,
    categoryIds?: string[],
    options?: LiveCourseDetails,
  ) {
    const queryRunner = this.dataSource.createQueryRunner()
    await queryRunner.startTransaction()
    let courseDetails
    try {
      if (options) {
        courseDetails = await this.liveCourseDetailsRepository.add({
          ...options,
          totalRegisteredStudents: 0,
        })
      } else {
        courseDetails = await this.regularCourseDetailsRepository.add({
          folders: [],
        })
      }

      const course = this.courseRepository.create({
        ...record,
        liveCourseDetails: options ? courseDetails : undefined,
        regularCourseDetails: options ? undefined : courseDetails,
      })
      course.categories = await this.getCourseCategories(categoryIds)
      const createdCourse = await this.courseRepository.save(course)
      await queryRunner.commitTransaction()
      return (await this.findById(createdCourse.id))!
    } catch (err) {
      await queryRunner.rollbackTransaction()
      throw new Error()
    } finally {
      await queryRunner.release()
    }
  }
  async update(
    id: ID,
    record: Partial<Omit<CourseModel, 'id'>>,
    categoryIds?: string[],
  ): Promise<CourseModel | null> {
    const courseToUpdate = await this.courseRepository.preload({
      id,
      ...record,
    })
    if (!courseToUpdate) {
      throw new Error(`Course with ID ${id} not found`)
    }

    courseToUpdate.categories = await this.getCourseCategories(categoryIds)

    return this.courseRepository.save(courseToUpdate)
  }

  async delete(id: ID): Promise<CourseModel | null> {
    const courseToDelete = await this.courseRepository.findOne({
      where: { id },
    })
    if (!courseToDelete) {
      throw new Error(`Course with ID ${id} not found`)
    }

    await this.courseRepository.remove(courseToDelete)
    return courseToDelete
  }

  private getCourseCategories(categoryIds?: string[]) {
    if (!categoryIds) {
      return []
    }
    return this.courseRepository.manager.findBy(Category, {
      id: In(categoryIds || []),
    })
  }
}
