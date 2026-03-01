import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { EnvConfigModule } from '../env-config/env-config.module'
import { UserModule } from '../user/user.module'
import { PaymentService } from './domain/adapters/payment.service.abstract'
import { CreatePaymentUseCase } from './domain/data/usecases/create-payment.usecase'
import { PaymentRepository } from './domain/repositories/payment.repository.abstract'
import { Payment } from './infrastructure/entities/payment.entity'
import { PaymentRepositoryImpl } from './infrastructure/repositories/payment.repository'
import { StripePaymentService } from './infrastructure/services/payment.service'

@Module({
  imports: [TypeOrmModule.forFeature([Payment]), UserModule, EnvConfigModule],
  providers: [
    CreatePaymentUseCase,
    {
      provide: PaymentRepository,
      useClass: PaymentRepositoryImpl,
    },
    {
      provide: PaymentService,
      useClass: StripePaymentService,
    },
  ],
  exports: [PaymentService, CreatePaymentUseCase],
})
export class PaymentModule {}
