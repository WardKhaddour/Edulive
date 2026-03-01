import { Injectable } from '@nestjs/common'
import {
  InternalServerErrorException,
  UnauthorizedException,
} from 'src/core/infrastructure/exceptions/http.exceptions'
import { UserRepository } from 'src/modules/user/domain/repositories/user.repository.abstract'
import { PaymentService } from '../../adapters/payment.service.abstract'
import { Payment } from '../../models/payment.model'
import { PaymentRepository } from '../../repositories/payment.repository.abstract'
import { CreatePaymentDto } from '../dtos/create-payment.dto'

@Injectable()
export class CreatePaymentUseCase {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly userRepository: UserRepository,
    private readonly paymentService: PaymentService,
  ) {}

  async execute({
    userId,
    amount,
    boughtEntityId,
    currency,
  }: CreatePaymentDto): Promise<Payment> {
    const user = await this.userRepository.findById(userId)
    if (!user) {
      throw new UnauthorizedException()
    }
    const paymentId = await this.paymentService.processPayment(userId, {
      amount,
      currency,
    })
    if (!paymentId) {
      throw new InternalServerErrorException()
    }

    const paymentDate = new Date()
    const payment = await this.paymentRepository.add({
      amount,
      user,
      paymentDate,
      paymentId,
      boughtEntityId,
    })
    return payment
  }
}
