import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Category } from 'src/modules/category/infrastructure/entities/category.entity'
import { Enrollment } from 'src/modules/enrollment/infrastructure/entities/enrollment.entity'
import { Report } from 'src/modules/report/infrastructure/entities/report.entity'
import { Review } from 'src/modules/review/infrastructure/entities/review.entity'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'

import {
  Check,
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { CourseType } from '../../domain/models/course.model'
import { LiveCourseDetails } from './live-course-details.entity'
import { RegularCourseDetails } from './regular-course-details.entity'

@Entity({ name: 'course' })
@Check(
  `("type" = 'R' AND "regularCourseDetailsId" IS NOT NULL AND "liveCourseDetailsId" IS NULL) OR ("type" = 'L' AND "regularCourseDetailsId" IS NULL AND "liveCourseDetailsId" IS NOT NULL)`,
)
export class Course {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  name: string

  @Column('decimal')
  price: number

  @Column(EntityId)
  authorId: ID

  @Column({ default: true })
  isDraft: boolean

  @Column('text', { array: true })
  cover: string[]

  @Column('text', { array: true })
  intro?: string[]

  @Column('text')
  description: string

  @Column('int', { default: 0 })
  totalHours?: number

  @Column('int', { default: 0 })
  totalReviews?: number

  @Column('decimal', { default: 0 })
  rate?: number

  @ManyToOne(() => User, user => user.courses, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'authorId' })
  author: User

  @ManyToMany(() => Category, category => category.courses, {
    onDelete: 'CASCADE',
  })
  @JoinTable({ name: 'course_categories' })
  categories: Category[]

  @OneToMany(() => Enrollment, enrollment => enrollment.course)
  enrollments: Enrollment[]

  @OneToMany(() => Report, report => report.course)
  reports?: Report[]

  @OneToMany(() => Review, review => review.course)
  reviews?: Review[]

  @Column('enum', { enum: CourseType })
  type: CourseType

  @OneToOne(() => RegularCourseDetails, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'regularCourseDetailsId' })
  regularCourseDetails: RegularCourseDetails

  @OneToOne(() => LiveCourseDetails, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'liveCourseDetailsId' })
  liveCourseDetails: LiveCourseDetails
}
