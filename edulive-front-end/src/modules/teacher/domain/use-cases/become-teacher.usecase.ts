import { GraphQLClient } from '@/common/graphql/client'
import { BecomeTeacherDto } from '../dtos/become-teacher.dto'
import { BECOME_TEACHER } from '../mutations/become-teacher.mutation'

export interface IBecomeTeacherUseCase {
  execute(teacherData: BecomeTeacherDto): Promise<void>
}

export class BecomeTeacherUseCase implements IBecomeTeacherUseCase {
  constructor(private readonly client: GraphQLClient) {}

  execute(teacherData: BecomeTeacherDto): Promise<void> {
    const values = Object.entries(teacherData).reduce(
      (acc, [key, value]) => {
        if (value) {
          acc[key] = value
        }
        return acc
      },
      {} as Record<string, unknown>,
    )

    return this.client.authorize().request(BECOME_TEACHER, values)
  }
}
