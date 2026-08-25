import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtModule } from "@nestjs/jwt";
import { UsersModule } from "../users/users.module";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./jwt.strategy";

@Module({
    imports: [
        PassportModule,
        UsersModule,
        JwtModule.register({
        secret: 'PAVLOV_kEY',
        signOptions: { expiresIn: '1h' },
    }), ],
    controllers: [AuthController],
    providers: [AuthService, JwtModule, PassportModule, JwtStrategy],
})
export class AuthModule{}