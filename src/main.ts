import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';


async function main() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Para remover data no definida en el DTO
      forbidNonWhitelisted: true //Para lanzar error si hay data no definida en el DTO
    }),
    // ValidationPipe options
  );


  await app.listen(process.env.PORT ?? 3000);
}
main();