import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { LiveCourseDetails } from 'src/modules/course/infrastructure/entities/live-course-details.entity'
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'

@Entity({ name: 'liveLesson' })
export class LiveLesson {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  name: string

  @Column('date')
  date: Date

  @Column('time')
  time: Date

  @Column('int')
  duration: number

  @Column(EntityId)
  authorId: ID

  @ManyToOne(() => LiveCourseDetails, liveCourse => liveCourse.liveLessons, {
    onDelete: 'CASCADE',
  })
  liveCourse: LiveCourseDetails
}
