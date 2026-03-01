import { ID } from 'src/core/types/id'
import { Enrollment } from '../models/enrollment.model'

export type EnrollmentOptions = {
  currency?: string
  courseId?: ID
}

export interface IEnrollmentStrategy {
  enroll(userId: ID, options?: EnrollmentOptions): Promise<Enrollment[]>
}
