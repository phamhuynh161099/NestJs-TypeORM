import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { IS_PERMITALL } from './commom/custom-decorator';

@Injectable()
export class LoginGuard implements CanActivate {
  constructor(
    @Inject(JwtService) private jwtService: JwtService,
    private reflector: Reflector,
  ) { }


  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // check free or private
    const isPermitAll = this.reflector.getAllAndOverride(IS_PERMITALL, [context.getHandler(), context.getClass()]);
    if (isPermitAll) {
      return true;
    }

    const request: Request = context.switchToHttp().getRequest();

    const authorization = request.headers['authorization'];

    if (!authorization) {
      throw new UnauthorizedException('')
    }

    const token = authorization.split(' ')[1];
    if (!token) {
      throw new UnauthorizedException('')
    }

    try {
      const decodedUser = this.jwtService.verify(token);
      request['user'] = decodedUser;
      return true;
    } catch (error) {
      throw new UnauthorizedException('')
    }
  }
}
