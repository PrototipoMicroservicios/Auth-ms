import { IsEAN, IsEmail, IsString, IsStrongPassword } from "class-validator";

export class LoginUserdTO {

    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    @IsStrongPassword()
    password: string;

}