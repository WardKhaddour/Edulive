import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'

import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity()
export class Cart {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  userId: ID

  @ManyToOne(() => User, user => user.carts)
  @JoinColumn({ name: 'userId' })
  user: User

  @ManyToMany(() => Course)
  @JoinTable()
  courses: Course[]
}
