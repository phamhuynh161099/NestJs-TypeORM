import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { UserService } from './user.service';
import { IS_REQUIRED_PERMISSIONS } from 'src/commom/custom-decorator';

@Injectable()
export class PermissionRbacGuard implements CanActivate {
  constructor(
    @Inject(UserService) private userService: UserService,
    private reflector: Reflector, // read metadata
  ) { }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    console.log('permision rbca');

    const userContext = context.switchToHttp().getRequest().user;
    if (!userContext) {
      return true
    }

    console.log('userContext...', userContext);
    const userPermissions = await this.userService.getRoleByUserId(userContext.id)

    if (!userPermissions || userPermissions.length === 0) {
      throw new UnauthorizedException("User does not have any permission")
    }

    console.log('userPemision', userPermissions.map((role) => role.permissions));

    const requiredPermissions = this.reflector.getAllAndOverride(IS_REQUIRED_PERMISSIONS, [context.getHandler(), context.getClass()])
    console.log('requiredPermissions', requiredPermissions);

    const hasPermission = userPermissions.some(role => role.permissions
      && role.permissions.some(permission => requiredPermissions.includes(permission.name))
    )

    console.log('hasPermission', hasPermission)

    return hasPermission;
  }
}
