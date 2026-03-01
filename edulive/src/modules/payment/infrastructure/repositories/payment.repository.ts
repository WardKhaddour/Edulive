import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import {
  Payment,
  Payment as PaymentModel,
} from '../../domain/models/payment.model'
import { PaymentRepository } from '../../domain/repositories/payment.repository.abstract'
import { ID } from 'src/core/types/id'

export class PaymentRepositoryImpl extends PaymentRepository {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
  ) {
    super()
  }
  async findAll(): Promise<PaymentModel[]> {
    return this.paymentRepository.find()
  }

  async findById(id: ID): Promise<PaymentModel | null> {
    return this.paymentRepository.findOne({ where: { id } })
  }

  async find(where: Record<string, any>): Promise<PaymentModel | null> {
    return this.paymentRepository.findOne({ where })
  }

  async add(record: Omit<Payment, 'id'>): Promise<PaymentModel> {
    const payment = this.paymentRepository.create(record)
    return this.paymentRepository.save(payment)
  }

  async update(
    id: ID,
    record: Partial<Omit<PaymentModel, 'id'>>,
  ): Promise<PaymentModel | null> {
    const paymentToUpdate = await this.paymentRepository.preload({
      id,
      ...record,
    })
    if (!paymentToUpdate) {
      throw new Error(`Payment with ID ${id} not found`)
    }

    return this.paymentRepository.save(paymentToUpdate)
  }

  async delete(id: ID): Promise<PaymentModel | null> {
    const payment = await this.paymentRepository.findOne({ where: { id } })
    if (!payment) {
      throw new Error(`Payment with ID ${id} not found`)
    }
    await this.paymentRepository.remove(payment)
    return payment
  }
}
