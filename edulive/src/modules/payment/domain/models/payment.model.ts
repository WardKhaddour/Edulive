import { ID } from 'src/core/types/id'
import { User } from 'src/modules/user/domain/models/user.model'

export class Payment {
  id: ID
  amount: number
  paymentDate: Date
  user: User
  paymentId: string
  boughtEntityId: ID
}
