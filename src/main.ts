import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('QA Practice API')
    .setDescription(
      'API REST para prática de testes de software (QA).\n\n' +
      '**Objetivo:** Aprender testes manuais (Postman/Insomnia) e automatizados (Jest/Supertest).\n\n' +
      '**Autenticação:** Faça login em `POST /auth/login` e use o token retornado no botão "Authorize" acima.\n\n' +
      '**⚠️ Esta API contém bugs propositais para fins didáticos.**',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', description: 'Token obtido via POST /auth/login' },
      'bearer',
    )
    .addTag('Health', 'Verificação de status da API')
    .addTag('Auth', 'Autenticação (login e geração de token)')
    .addTag('Users', 'CRUD de usuários')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api-docs', app, document, {
    customSiteTitle: 'QA Practice API - Swagger',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\n🚀 QA Practice API rodando em http://localhost:${port}`);
  console.log(`📋 Health check: http://localhost:${port}/health`);
  console.log(`📖 Swagger UI: http://localhost:${port}/api-docs\n`);
}

bootstrap();
