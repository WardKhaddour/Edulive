import { ID } from 'src/core/types/id'

export type PaymentOptions = {
  amount: number
  currency?: string
}

export abstract class PaymentService {
  abstract processPayment(userId: ID, options: PaymentOptions): Promise<string>
}
