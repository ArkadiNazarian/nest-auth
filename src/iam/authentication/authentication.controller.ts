import { Body, Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import { AuthenticationService } from './authentication.service.js';
import { SignupDTO } from './dto/signup.js';
import { SignInDTO } from './dto/signin.js';
import type { Response } from 'express';
import { Public } from './decorator/public.decorator.js';

@Public()
@Controller('authentication')
export class AuthenticationController {
    constructor(private readonly authService: AuthenticationService) { }

    @Post('signup')
    async signup(@Body() data: SignupDTO) {
        return this.authService.signUp(data)
    }

    // post method in nestjs return 201 so for this we use httpCode to "ok" to return 200 if successful
    @HttpCode(HttpStatus.OK)
    @Post('signin')
    async signin(@Res({ passthrough: true }) response: Response, @Body() data: SignInDTO) {
        // const accessToken = await this.authService.signIn(data)

        // response.cookie('accessToken', accessToken, {
        //     secure: true,
        //     sameSite: true,
        //     httpOnly:true
        // })

        return this.authService.signIn(data)
    }
}
