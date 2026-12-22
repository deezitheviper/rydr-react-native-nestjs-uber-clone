import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { UserService } from '../user/user.service';
import { CreateRideDto } from '../ride/dto/create-ride.dto';
import { RideService } from '../ride/ride.service';


@Injectable()
export class PaymentService {
    private readonly stripe: Stripe;

    constructor(config: ConfigService,
        private userService:UserService,
        private rideService:RideService
    ) {
        const secretKey = config.getOrThrow<string>('STRIPE_SECRET_KEY');
        this.stripe = new Stripe(secretKey);
    }

    async bookRide(price: number, userId: string):Promise<{paymentIntent:string|null;
        customer:string; paymentMethod:string|Stripe.PaymentMethod | null; customerSessionClientSecret:string
    }> {
        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            throw new BadRequestException('Price must be a positive number');
        }

        const amount = Math.round(numericPrice * 100);
        const user = await this.userService.findOne(userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        let customer: Stripe.Customer | undefined;

        if (user.stripeCustomerId) {
            try {
                const existingCustomer = await this.stripe.customers.retrieve(
                    user.stripeCustomerId,
                );

                if (!existingCustomer.deleted) {
                    customer = existingCustomer;
                }
            } catch (error) {
                if (
                    !(error instanceof Stripe.errors.StripeInvalidRequestError) ||
                    error.code !== 'resource_missing'
                ) {
                    throw error;
                }
            }
        }

        if (!customer) {
            customer = await this.stripe.customers.create({
                email: user.email,
                metadata: { userId },
            });
            user.stripeCustomerId = customer.id;
            await this.userService.saveUser(user);
        }

        const customerSession = await this.stripe.customerSessions.create({
            customer: customer.id,
            components: {
            mobile_payment_element: {
                enabled: true,
                features: {
                payment_method_save: 'enabled',
                payment_method_redisplay: 'enabled',
                payment_method_remove: 'enabled'
                }
            },
            },
        });
        const paymentIntent = await this.stripe.paymentIntents.create({
            amount,
            currency: 'usd',
            customer: customer.id,

            automatic_payment_methods: {
            enabled: true,
            }, 
        });

        return {
            paymentIntent: paymentIntent.client_secret,
            customerSessionClientSecret: customerSession.client_secret,
            customer: customer.id,
            paymentMethod: paymentIntent.payment_method
        }

    }


    async payRide(dto:CreateRideDto,userId:string){
        return this.rideService.create(dto,userId)
    }

}
