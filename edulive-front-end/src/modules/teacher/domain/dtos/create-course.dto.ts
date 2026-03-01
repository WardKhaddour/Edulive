export type CreateCourseDto = {
  name: string
  price: number
  description: string
  intro: File
  cover: File
  categories:string[]
  options?: {
    capacity: number
  }
}
