import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StockModule } from './stock/stock.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Stock } from './stock/entities/stock.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { Permission } from './user/entities/permission.entity';
import { Role } from './user/entities/role.entity';
import { AdminModule } from './admin/admin.module';
import { LoginGuard } from './login.guard';
import { PermissionRbacGuard } from './user/permission-rbac.guard';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [StockModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '103.155.161.244',
      port: 3306,
      username: 'dbeaver_user',
      password: 'password123',
      database: 'stock_nest',
      synchronize: true,
      logging: true,
      entities: [Stock, User, Permission, Role],
      subscribers: [],
      poolSize: 10,
      connectorPackage: "mysql2"
    }),
    JwtModule.register({
      global: true,
      secret: 'stock-secret',
      signOptions: { expiresIn: '1h' },
    }),
    UserModule,
    AdminModule
  ],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: APP_GUARD,
      useClass: LoginGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionRbacGuard,
    },
  ],
})
export class AppModule { }
