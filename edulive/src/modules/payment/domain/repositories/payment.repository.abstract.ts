import { GenericRepository } from 'src/core/domain/adapters/repository.interface'
import { ID } from 'src/core/types/id'
import { Payment } from '../models/payment.model'

export abstract class PaymentRepository implements GenericRepository<Payment> {
  abstract findAll(filter?: Record<string, any> | undefined): Promise<Payment[]>

  abstract findById(id: ID): Promise<Payment | null>

  abstract find(where: Record<string, any>): Promise<Payment | null>

  abstract add(
    record: Omit<Payment, 'id'>,
    ...additional: any[]
  ): Promise<Payment>

  abstract update(
    id: ID,
    record: Partial<Omit<Payment, 'id'>>,
  ): Promise<Payment | null>

  abstract delete(id: ID): Promise<Payment | null>
}
