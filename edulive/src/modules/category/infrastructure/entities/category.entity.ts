import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Course } from 'src/modules/course/infrastructure/entities/course.entity'
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity({ name: 'category' })
export class Category {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column({ unique: true })
  name: string

  @Column('text', { array: true })
  icon: string[]

  @ManyToMany(() => Course, course => course.categories, {
    onDelete: 'CASCADE',
  })
  @JoinTable({ name: 'course_categories' })
  courses: Course[]

  @ManyToOne(() => Category, category => category.subcategories, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  parentCategory: Category

  @OneToMany(() => Category, category => category.parentCategory)
  subcategories: Category[]
}
