import { Module } from "@nestjs/common";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Users } from "./entity/entity.user";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

@Module({
    imports: [PassportModule,
        JwtModule.register({
        secret: 'PAVLOV_kEY',
        signOptions: { expiresIn: '1h' },
    }),
    TypeOrmModule.forFeature([Users])],
    controllers: [UsersController],
    providers: [UsersService],
    exports: [UsersService, JwtModule, TypeOrmModule, PassportModule]
})
export class UsersModule { }