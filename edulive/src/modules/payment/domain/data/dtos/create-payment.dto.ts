import { ID } from 'src/core/types/id'

export type CreatePaymentDto = {
  amount: number
  userId: ID
  boughtEntityId: ID
  currency?: string
}
