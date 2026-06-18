import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for React frontend
  app.enableCors();

  // Enable global validation (Enforces our DTO rules)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strips out properties that shouldn't be there
      forbidNonWhitelisted: true, // Throws an error if extra properties are sent
    }),
  );

  await app.listen(3000);
}
bootstrap();