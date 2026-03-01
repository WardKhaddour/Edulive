import { Injectable } from '@nestjs/common'
import { ID } from 'src/core/types/id'
import { EnvConfigService } from 'src/modules/env-config/domain/adapters/env-config.abstract'
import Stripe from 'stripe'
import {
  PaymentOptions,
  PaymentService,
} from '../../domain/adapters/payment.service.abstract'

@Injectable()
export class StripePaymentService extends PaymentService {
  private stripe: Stripe

  constructor(private readonly configService: EnvConfigService) {
    super()
    this.stripe = new Stripe(this.configService.stripeApiKey, {
      apiVersion: '2024-06-20',
    })
  }

  async processPayment(
    userId: ID,
    { amount, currency = 'usd' }: PaymentOptions,
  ): Promise<string> {
    return userId + amount.toString() + currency
    // const paymentIntent = await this.stripe.paymentIntents.create({
    //   amount: 15000,
    //   currency,
    //   payment_method_types: ['card'],
    //   metadata: { userId },
    // })

    // return paymentIntent.id
  }
}
