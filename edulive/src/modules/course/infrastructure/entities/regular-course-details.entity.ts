import { EntityId } from 'src/core/constants/id'
import { ID } from 'src/core/types/id'
import { Folder } from 'src/modules/folder/infrastructure/entities/folder.entity'
import { Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'

@Entity()
export class RegularCourseDetails {
  @PrimaryGeneratedColumn(EntityId)
  id: ID

  @OneToMany(() => Folder, folder => folder.regularCourseDetails)
  folders: Folder[]
}
