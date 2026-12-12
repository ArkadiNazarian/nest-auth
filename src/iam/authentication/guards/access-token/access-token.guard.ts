import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { IS_PUBLIC_KEY, REQUEST_USER_KEY } from '../../../constants/im.constants.js';
import { Reflector } from '@nestjs/core';

@Injectable()
export class AccessTokenGuard implements CanActivate {

  constructor(private readonly jwtService: JwtService, private readonly reflector: Reflector) { }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {

    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request & { [key: string]: any }>()

    if (!request.headers) {
      throw new UnauthorizedException()
    }

    const token = request.headers?.authorization?.split(' ')[1]

    if (!token) {
      throw new UnauthorizedException()
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, { secret: process.env.JWT_SECRET })

      request[REQUEST_USER_KEY] = payload

    } catch {
      throw new UnauthorizedException()
    }

    return true;
  }
}
