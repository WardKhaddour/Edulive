import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class Review {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @ManyToOne(() => User, user => user.reviews)
  user: User

  @ManyToOne(() => Course, course => course.reviews)
  course: Course

  @Column()
  rating: number

  @Column({ nullable: true })
  comment?: string
}
