import { Cart } from 'src/modules/cart/infrastructure/entities/cart.entity'
import { Enrollment } from 'src/modules/enrollment/infrastructure/entities/enrollment.entity'

import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import { Payment } from 'src/modules/payment/infrastructure/entities/payment.entity'
import { Report } from 'src/modules/report/infrastructure/entities/report.entity'
import { Review } from 'src/modules/review/infrastructure/entities/review.entity'
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'
import { Role } from '../../domain/models/user.model'

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  firstName: string

  @Column()
  lastName: string

  @Column({ unique: true })
  email: string

  @Column('text')
  password: string

  @Column({ unique: true })
  phoneNumber: string

  @CreateDateColumn()
  createdAt?: Date

  @UpdateDateColumn()
  updatedAt?: Date

  @Column({ nullable: true })
  description?: string

  @Column({ nullable: true })
  website?: string

  @Column({ nullable: true })
  linkedin?: string

  @Column({ nullable: true })
  x?: string

  @Column({ nullable: true })
  youtube?: string

  @Column('text', { default: [], nullable: true, array: true })
  avatar: string[]

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role?: Role

  @Column({ nullable: true, default: new Date() })
  passwordChangedAt?: Date

  @Column({ nullable: true })
  passwordRetryInterval?: Date

  @Column({ default: 5 })
  tryLoginAttempts?: number

  @Column({ default: false })
  emailVerified?: boolean

  @Column({ default: true })
  phoneVerified?: boolean

  @Column({ default: true })
  isActive?: boolean

  @Column({ default: false })
  isTeacher?: boolean

  @Column({ nullable: true })
  resetPasswordToken?: string

  @Column({ nullable: true })
  resetPasswordTokenExpiration?: Date

  @Column({ nullable: true })
  verifyEmailToken?: string

  @Column({ nullable: true })
  verifyEmailTokenExpiration?: Date

  @Column({ nullable: true })
  verifyPhoneToken?: string

  @Column({ nullable: true })
  verifyPhoneTokenExpiration?: Date

  @Column({ nullable: true, default: false })
  twoFaEnabled?: boolean

  @Column({ nullable: true })
  twoFaToken?: string

  @Column({ nullable: true, default: false })
  twoFaTokenExpiration?: string

  @OneToMany(() => Course, course => course.author)
  courses: Course[]

  @OneToMany(() => Cart, cart => cart.user, {})
  carts: Cart[]

  @OneToMany(() => Enrollment, enrollment => enrollment.user)
  enrollments: Enrollment[]

  @OneToMany(() => Payment, payment => payment.user)
  payments: Payment[]

  @OneToMany(() => Report, report => report.user)
  reports?: Report[]

  @OneToMany(() => Review, review => review.user)
  reviews?: Review[]
}
