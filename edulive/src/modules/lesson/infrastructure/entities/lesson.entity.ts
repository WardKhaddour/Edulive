import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Folder } from 'src/modules/folder/infrastructure/entities/folder.entity'
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'

@Entity({ name: 'lesson' })
export class Lesson {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @Column()
  name: string

  @Column()
  type: string

  @Column()
  order: number

  @Column()
  length: number

  @Column('text', { array: true })
  path: string[]

  @Column(EntityId)
  authorId: ID

  @ManyToOne(() => Folder, folder => folder.lessons, { onDelete: 'CASCADE' })
  folder: Folder
}
