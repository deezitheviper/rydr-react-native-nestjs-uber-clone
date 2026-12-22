import { Body, Controller, Post, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreateRideDto } from '../ride/dto/create-ride.dto';

@Controller('payment')
export class PaymentController {
    constructor(
       private paymentService:PaymentService
    ){}

    @Post('initialize')
    bookRide(@Body('price') price:number, @Req() req:any){ 
        return this.paymentService.bookRide(price, req.user.id)
    }

    @Post('pay-ride')
    payRide(@Body() dto:CreateRideDto, @Req() req:any){
        return this.paymentService.payRide(dto,req.user.id)
    }

}

