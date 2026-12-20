import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateRideDto {
    @IsString()
    @IsNotEmpty()
    originAddress: string;

    @IsString()
    @IsNotEmpty()
    destinationAddress: string;

    @IsNumber()
    originLatitude: number;

    @IsNumber()
    originLongitude: number;

    @IsNumber()
    destinationLatitude: number;

    @IsNumber()
    destinationLongitude: number;

    @IsNumber()
    rideTime: number;

    @IsNumber()
    farePrice: number;

    @IsString()
    @IsNotEmpty()
    paymentStatus: string;

    @IsString()
    @IsNotEmpty()
    driverId: string;

    
}
