import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { User } from '../user/entities/user.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { ResendVerifyDTO } from './dto/resend-verify.dto';
import { VerifyRegDTO } from './dto/verify-reg.dto';
import { ChangeEmailDTO } from './dto/change-email.dto';
import { VerifyEmailChangeDTO } from './dto/verify-email-change.dto';
import { ForgotPasswordDTO } from './dto/forgot-pasword.dto';
import { ResetPasswordDTO } from './dto/reset-password.dto';
import { JwtAuthGuard } from './jwt-auth.guard';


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

    @Post('refresh')
    refresh(@Body('refreshToken') token:string){
        return this.authService.refresh(token)
    }

    @Post('signup')
    register(@Body() dto:CreateUserDto){
        return this.authService.register(dto)
    }

    @Post('google')
    googleSignin(@Body('idToken') idToken:string){
        return this.authService.googleSignin(idToken)
    }

    @Post('resend-verification')
    resendVerification(@Body() dto:ResendVerifyDTO){
        return this.authService.resendVerify(dto)
    }

    @Post('verify-email')
    verifyReg(@Body() dto:VerifyRegDTO){
        return this.authService.verifyReg(dto)
    }

    @Post('email-change')
    requestEmailChange(@Body() dto:ChangeEmailDTO, @Req() req:AuthenticatedRequest){
        return this.authService.requestEmailChange(req.user.id,dto.email)
    }

    @Post('email-change/verify')
    verifyEmailChange(@Body() dto: VerifyEmailChangeDTO, @Req() req:AuthenticatedRequest){
        return this.authService.verifyEmailChange(req.user.id,dto.code)
    }

    @Post('forgot-password')
    forgotPassword(@Body() dto:ForgotPasswordDTO){
        return this.authService.forgotPassword(dto)
    }

    @Post('reset-password')
    resetPassword(@Body() dto:ResetPasswordDTO){
        return this.authService.resetPassword(dto)
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(@Req() req:AuthenticatedRequest){
        return this.authService.getProfile(req.user.id)
    }
}



