import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/infrastructure/entities/user.entity'
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity()
export class Payment {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column('numeric')
  amount: number

  @CreateDateColumn()
  paymentDate: Date

  @Column()
  paymentId: ID

  @Column()
  boughtEntityId: ID

  @ManyToOne(() => User, user => user.payments, { nullable: false })
  user: User
}
