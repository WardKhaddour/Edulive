import { ID } from 'src/core/types/id'

export type CoursesFilterDto = {
  categories?: string[]
  author?: ID
  search?: string
  enrolled?: { userId: ID }
}
