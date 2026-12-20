import { Body, Controller, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PayRideDTO } from './dto/pay-ride.dto';

@Controller('payment')
export class PaymentController {
    constructor(
       private paymentService:PaymentService
    ){}

    @Post('initialize')
    bookRide(@Body('price') price:number, @Req() req:any){ 
        return this.paymentService.bookRide(price, req.user.id)
    }


}

