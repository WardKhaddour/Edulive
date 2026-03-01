import { createUnionType, Field, ObjectType } from '@nestjs/graphql'
import { FolderType } from 'src/modules/folder/infrastructure/graphql/types/folder.type'
import { LiveLessonType } from 'src/modules/live-lesson/infrastructure/graphql/types/live-lesson.type'

@ObjectType()
export class RegularCourseDetailsType {
  @Field(() => [FolderType], { nullable: true })
  folders?: FolderType[]
}

@ObjectType()
export class LiveCourseDetailsType {
  @Field(() => String)
  id: string

  @Field(() => [LiveLessonType])
  lessons: LiveLessonType[]

  @Field(() => Number)
  capacity: number

  @Field(() => Number)
  totalRegisteredStudents: number
}

export const CourseDetailsType = createUnionType({
  name: 'CourseDetails',
  types: () => [RegularCourseDetailsType, LiveCourseDetailsType] as const,
  resolveType(value) {
    if ('capacity' in value) {
      return 'LiveCourseDetailsType'
    }
    return 'RegularCourseDetailsType'
  },
})
