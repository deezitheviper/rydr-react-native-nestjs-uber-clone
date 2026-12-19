import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

@Injectable()
export class PaymentService {
    private readonly stripe: Stripe;

    constructor(config: ConfigService) {
        const secretKey = config.getOrThrow<string>('STRIPE_SECRET_KEY');
        this.stripe = new Stripe(secretKey);
    }

    async bookRide(price:number) {
        const numericPrice = Number(price);

        if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
            throw new BadRequestException('Price must be a positive number');
        }

        const amount = Math.round(numericPrice * 100);
        const customer = await this.stripe.customers.create({});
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
        }

    }
}
