import { Body, Controller, Get, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import { UsersDto } from "./dto/createUsers.dto";
import { Users } from "./entity/entity.user";

@Controller('api/users')
export class UsersController{
    constructor(private readonly usersService: UsersService){}
    
    @Post('create')
    RegisterUser(@Body()user:UsersDto): Promise<Users> {
        return this.usersService.Register(user);
    }
}