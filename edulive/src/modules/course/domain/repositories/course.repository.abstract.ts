import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Course } from '../models/course.model'
import { LiveCourseDetails } from '../models/live-course-details.model'
import { RegularCourseDetails } from '../models/regular-course-details.model'

export abstract class CourseRepository implements GenericRepository<Course> {
  abstract findAll(filter?: Record<string, any> | undefined): Promise<Course[]>
  abstract findById(id: ID): Promise<Course | null>
  abstract find(where: Record<string, any>): Promise<Course | null>
  abstract add(
    record: Omit<Course, 'id' | 'author'>,
    categoryIds?: string[],
    options?:
      | RegularCourseDetails
      | Omit<LiveCourseDetails, 'totalRegisteredStudents' | 'id'>,
  ): Promise<Course>

  abstract update(
    id: ID,
    record: Partial<Omit<Course, 'id'>>,
    categoryIds?: string[],
  ): Promise<Course | null>
  abstract delete(id: ID): Promise<Course | null>
}
