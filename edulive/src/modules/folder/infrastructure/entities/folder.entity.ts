import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { RegularCourseDetails } from 'src/modules/course/infrastructure/entities/regular-course-details.entity'
import { Lesson } from 'src/modules/lesson/infrastructure/entities/lesson.entity'
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm'

@Entity('folder')
export class Folder {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  name: string

  @Column('int')
  order: number

  @Column(EntityId)
  authorId: ID

  @ManyToOne(() => RegularCourseDetails, details => details.folders)
  regularCourseDetails: RegularCourseDetails

  @OneToMany(() => Lesson, lesson => lesson.folder)
  lessons: Lesson[]
}
