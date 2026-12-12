import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../../users/schemas/user.schema.js';
import { Model } from 'mongoose';
import { SignupDTO } from './dto/signup.js';
import bcrypt from 'bcryptjs';
import { SignInDTO } from './dto/signin.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthenticationService {
    constructor(@InjectModel(User.name) private UserModel: Model<User>, private readonly jwtService: JwtService) { }

    async signUp(data: SignupDTO) {
        const isUserExisted = await this.UserModel.findOne({
            email: data.email
        })

        if (isUserExisted) {
            throw new ConflictException('User already exists')
        }

        const hashPassword = await bcrypt.hash(data.password, 12)

        const createUser = await this.UserModel.create({
            email: data.email,
            name: data.name,
            password: hashPassword,
            role: data.role
        })

        return createUser
    }

    async signIn(data: SignInDTO) {
        const isUserExisted = await this.UserModel.findOne({
            email: data.email
        }).select('+password')

        if (!isUserExisted) {
            throw new UnauthorizedException('User does not exist')
        }

        const isPasswordMatched = await bcrypt.compare(
            data.password,
            isUserExisted.password
        )

        if (!isPasswordMatched) {
            throw new UnauthorizedException('Invalid email or password')
        }

        const accessToken = await this.jwtService.signAsync({
            _id: isUserExisted._id,
            email: isUserExisted.email,
            role: isUserExisted.role,

        })

        return accessToken
    }
}
