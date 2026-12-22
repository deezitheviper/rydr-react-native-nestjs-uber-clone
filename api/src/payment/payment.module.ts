import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { UserModule } from '../user/user.module';
import { RideModule } from '../ride/ride.module';

@Module({
  imports: [UserModule, RideModule],
  providers: [PaymentService],
  controllers: [PaymentController]
})
export class PaymentModule {}
