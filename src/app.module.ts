import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoffeesModule } from './coffees/coffees.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [CoffeesModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
