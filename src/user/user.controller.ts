import { Body, Controller, Delete, Get, Post, Req, SetMetadata, UseGuards, ValidationPipe } from '@nestjs/common';
import { Request } from 'express';
import { LoginUserDto } from './dto/login-user.dto';
import { RegisterUserDto } from './dto/register-user.dto';
import { UserService } from './user.service';
import { LoginUserVo } from './vo/login-user.vo';
import { LoginGuard } from 'src/login.guard';
import { PermissionGuard } from './permission.guard';
import { PermitAll } from 'src/commom/custom-decorator';

@Controller('user')
@PermitAll()
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('register')
  async create(@Body() user: RegisterUserDto) {
    return this.userService.register(user);
  }


  @Post('login')
  async login(@Body(ValidationPipe) user: LoginUserDto): Promise<LoginUserVo> {
    return this.userService.login(user);
  }

  @Get('profile')
  @UseGuards(LoginGuard)
  async getProfile(@Req() req: Request) {
    const user = req['user'];
    console.log('User Profile', user)
    return '';
  }

  @Delete('delete')
  @UseGuards(LoginGuard, PermissionGuard)
  @SetMetadata('permissions', ['DEL_USER'])
  async deleteUser(@Body('id') id: number) {
    return `delete user id ${id}`
  }


}
