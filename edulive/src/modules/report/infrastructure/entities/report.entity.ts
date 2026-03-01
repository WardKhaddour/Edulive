import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'

import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity()
export class Report {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  userId: ID

  @Column()
  courseId: ID

  @Column()
  message: string

  @Column()
  createdAt: Date

  @ManyToOne(() => User, user => user.reports)
  @JoinColumn({ name: 'userId' })
  user: User

  @ManyToOne(() => Course, course => course.reports)
  @JoinColumn({ name: 'courseId' })
  course: Course
}
