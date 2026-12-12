import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { User } from '../user/entities/user.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { ResendVerifyDTO } from './dto/resend-verify.dto';
import { VerifyRegDTO } from './dto/verify-reg.dto';


interface AuthenticatedRequest {
  user: User;
}


@Controller('auth')
export class AuthController {
    constructor(
        private authService:AuthService
    ){}

    @UseGuards(LocalAuthGuard)
    @Post('login')
    login(@Req() req:AuthenticatedRequest){
        return this.authService.login(req.user)
    }

    @Post('signup')
    register(@Body() dto:CreateUserDto){
        return this.authService.register(dto)
    }

    @Post('resend-verification')
    resendVerification(@Body() dto:ResendVerifyDTO){
        return this.authService.resendVerify(dto)
    }

    @Post('verify-email')
    verifyReg(@Body() dto:VerifyRegDTO){
        return this.authService.verifyReg(dto)
    }
    
}
