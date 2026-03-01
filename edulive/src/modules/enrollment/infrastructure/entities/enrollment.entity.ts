import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'
import {
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity()
@Index(['user', 'course'], { unique: true })
export class Enrollment {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @ManyToOne(() => User, user => user.enrollments, { onDelete: 'CASCADE' })
  user: User

  @ManyToOne(() => Course, course => course.enrollments, {
    onDelete: 'CASCADE',
  })
  course: Course

  @CreateDateColumn()
  enrolledAt: Date
}
