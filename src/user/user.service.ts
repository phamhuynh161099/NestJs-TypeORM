import { HttpException, Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { createHash } from 'crypto';
import { LoginUserDto } from './dto/login-user.dto';
import { LoginUserVo } from './vo/login-user.vo';
import { JwtService } from '@nestjs/jwt';
import { Role } from './entities/role.entity';

function md5(string) {
  const hash = createHash('md5');
  hash.update(string);
  return hash.digest('hex');
}

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @Inject(JwtService) private jwtService: JwtService,

    @InjectRepository(Role)
    private roleRepository: Repository<Role>,

  ) { }

  // register new user
  async register(user: RegisterUserDto) {
    const existingUser = await this.usersRepository.findOne({
      where: { username: user.username },
    });

    if (existingUser) {
      throw new HttpException('User already exists', 200);
    } else {
    }

    const newUser = this.usersRepository.create(user);
    newUser.password = md5(user.password);
    this.usersRepository.save(newUser);
    return 'OK'
  }


  async login(user: LoginUserDto): Promise<LoginUserVo> {
    const foundUser = await this.usersRepository.findOne({
      where: { username: user.username },
    });

    if (!foundUser) {
      throw new HttpException('User does not exist', 404);
    }
    if (foundUser.password !== md5(user.password)) {
      throw new HttpException('Error', 401);
    }

    const token = this.jwtService.sign({
      userId: foundUser.id,
      username: foundUser.username,
      iat: Math.floor(Date.now() / 1000)
    });

    const loginUserVo = new LoginUserVo();
    loginUserVo.elements = {
      user: foundUser,
      token: token
    }

    return loginUserVo
  }

  async getPermissionByUserName(userName: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { username: userName },
      // relations: {
      //   permissions: true
      // }
    });

    if (!user) {
      throw new HttpException('User does not exist', 404);
    }

    return user
  }

  async getRoleByUserId(userId: number): Promise<Role[]> {
    const roles = await this.roleRepository.find({
      where: {
        id: userId
      },
      relations: {
        permissions: true
      }
    })

    return roles

  }

}
