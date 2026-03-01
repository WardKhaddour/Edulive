import { ID } from "@/common/types/id.type"

export type Lesson = {
    id: ID
    name: string
    order: number
    path: string[]
}
