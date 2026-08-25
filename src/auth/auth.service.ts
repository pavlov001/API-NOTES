import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Users } from "../users/entity/entity.user";
import { Repository } from "typeorm/browser/repository/Repository.js";
import { LoginDto } from "./login.dto";
import * as bcrypt from 'bcrypt';
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService{
    constructor(@InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly jwtService: JwtService){}
    
    async Login(user:LoginDto){
        const checkEmail = await this.usersRepository.findOne({
            where: {email:user.email}
        })

        if(!checkEmail){
            throw new Error("User with this email does not exist");
        }

        const checkPassword = await bcrypt.compare(user.password, checkEmail.password);
        if(!checkPassword){
            throw new Error("Incorrect password");
        }

        const payload = {email:checkEmail.email, sub:checkEmail.id};
        const token = await this.jwtService.signAsync(payload);

        return { token };
    }
}