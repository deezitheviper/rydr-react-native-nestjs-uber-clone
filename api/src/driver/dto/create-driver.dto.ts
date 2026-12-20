import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateDriverDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @IsNotEmpty()
    profileImageUrl: string;

    @IsString()
    @IsNotEmpty()
    carImageUrl: string;

    @IsNumber()
    carSeats: number;

    @IsNumber()
    rating: number;
}
