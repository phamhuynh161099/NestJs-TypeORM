import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { UserService } from './user.service';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private userService: UserService,
    private reflector: Reflector, // read metadata
  ) { }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {

    console.log('permision guard')
    const request = context.switchToHttp().getRequest();
    const userContext = request.user;

    if (!userContext) {
      throw new UnauthorizedException('User not found in request context')
    }

    // const foundUser = await this.userService.getPermissionByUserName(userContext.username);
    // if (!foundUser) {
    //   throw new UnauthorizedException('User dont have permission')
    // }

    // if (!foundUser.permissions || foundUser.permissions.length === 0) {
    //   throw new UnauthorizedException('User dont have permission')
    // }

    // const requiredPermissions = this.reflector.get<string[]>('permissions', context.getHandler());
    // if (!requiredPermissions || requiredPermissions.length === 0) {
    //   throw new UnauthorizedException('No permission required for this route')
    // }

    // if (!foundUser.permissions.some(permission => requiredPermissions.includes(permission.name))) {
    //   throw new UnauthorizedException('User dont have permission')
    // }

    return true;
  }
}
