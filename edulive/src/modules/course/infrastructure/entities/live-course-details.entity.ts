import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { LiveLesson } from 'src/modules/live-lesson/infrastructure/entities/live-lesson.entity'
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class LiveCourseDetails {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  capacity: number

  @Column()
  totalRegisteredStudents: number

  @OneToMany(() => LiveLesson, liveLesson => liveLesson.liveCourse)
  liveLessons: LiveLesson[]
}
