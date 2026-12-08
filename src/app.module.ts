import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoffeesModule } from './coffees/coffees.module.js';
import { UsersModule } from './users/users.module.js';
import {ConfigModule} from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose';
import { IamModule } from './iam/iam.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URL!),
    CoffeesModule,
    UsersModule,
    IamModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
