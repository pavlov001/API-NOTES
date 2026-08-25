import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class UsersDto{
    @IsString()
    @IsNotEmpty()
    username:string;
    
    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsString()
    @IsNotEmpty() 
    password:string;
    static email: any;

}