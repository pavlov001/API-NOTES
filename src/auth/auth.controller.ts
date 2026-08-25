import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./login.dto";

@Controller('api/auth')
export class AuthController{
    constructor(private readonly authService: AuthService){}
    
    @Post('login')
    async Login(@Body() user: LoginDto) {
        return this.authService.Login(user);
    }
}