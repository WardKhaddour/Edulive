import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm'

@Entity()
@Unique(['observerId', 'subjectId'])
export class TeacherSubscription {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  observerId: ID

  @Column()
  subjectId: ID

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'observerId' })
  observer: User

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'subjectId' })
  subject: User
}
