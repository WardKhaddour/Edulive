import { ID } from '@/common/types/id.type'

export const COURSES = (categoryId?: ID, authorId?: ID, search?: string) => {
  return ['courses', categoryId, authorId, search].filter(
    el => el !== undefined,
  )
}
export const COURSE = (courseId: ID) => ['course', courseId.toString()]
export const CATEGORIES = 'categories'
export const CART = 'cart'
export const LESSON = (lessonId: ID) => ['lesson', lessonId.toString()]
export const LIVE_LESSONS = (courseId: ID) => ['lessons', courseId.toString()]
