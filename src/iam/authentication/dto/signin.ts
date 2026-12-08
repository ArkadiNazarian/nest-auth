import { IsEmail, IsNotEmpty, Length } from "class-validator";

export class SignInDTO {
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @Length(4, 8)
    password: string;
}