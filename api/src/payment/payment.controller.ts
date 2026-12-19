import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
    constructor(
       private paymentService:PaymentService
    ){}

    @Post('initialize')
    bookRide(@Body('price') price:number){ 
        return this.paymentService.bookRide(price)
    }
}

