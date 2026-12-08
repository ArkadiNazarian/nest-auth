import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      // this removes extra properties that doesnt exist in DTO
      whitelist: true,
      // this gives error if extra properties exist in body
      forbidNonWhitelisted: true,
      // transform comming object that we exactly expecting in DTO
      transform: true,
    })
  )
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
