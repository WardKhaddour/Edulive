import { ID } from '@/common/types/id.type'

export type LessonResponseDto = {
  id: ID
  name: string
  order: number
  path: string[]
}
