import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Users } from "./entity/entity.user";
import { UsersDto } from "./dto/createUsers.dto";
import * as bcrypt from 'bcrypt';
import { LoginDto } from "../auth/login.dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  async Register(user: UsersDto) {
    const isExisting = await this.usersRepository.findOne({
      where: { email: user.email },
    });

    if (isExisting) {
      throw new ConflictException("User with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const newUser = this.usersRepository.create({
      ...user,
      password: hashedPassword,
    });

    return this.usersRepository.save(newUser);
   
  }


 
}