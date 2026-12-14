import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from "class-validator";

export class ResetPasswordDTO{
        @IsEmail()
        email: string;
        
        @Matches(/^\d{6}$/,{message: "Input only a 6 digit number"})
        code: string;
        
        @IsString()
        @IsNotEmpty()
        @MinLength(8, {message: 'Password must be at least 8 character'})
        @Matches(/(?=.*[A-Z])/, {message: 'Password must contain at least one uppercase'})
        @Matches(/(?=.*[a-z])/, {message: "Password must be at least one lowercase letter"})
        @Matches(/(?=.*\d)/, {message: 'Password must contain at least one number'})
        @Matches(/(?=.*[@$!%*?&])/, {message: 'Password must contain at least a special character'})
        password: string;
}