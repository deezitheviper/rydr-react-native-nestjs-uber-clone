import { Matches } from "class-validator";

export class VerifyEmailChangeDTO{
    @Matches(/^\d{6}$/)
    code: string;
}