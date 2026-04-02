# QA Practice API - NestJS

API REST para prática de testes de software (QA), criada com NestJS.
Ideal para aprender testes manuais (Postman/Insomnia) e automatizados (Jest/Supertest).

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento (com hot-reload)
npm run start:dev

# Rodar em modo produção
npm run build && npm run start:prod
```

A API roda em **http://localhost:3000** por padrão.

### Swagger UI (documentação interativa)

Após iniciar a API, acesse: **http://localhost:3000/api-docs**

- Teste todas as rotas diretamente pelo navegador
- Clique em **Authorize** e cole o token do login para acessar rotas privadas
- JSON spec disponível em: `http://localhost:3000/api-docs-json`

## Usuários pré-cadastrados

| Nome             | Email             | Senha     |
|------------------|-------------------|-----------|
| João Silva       | joao@email.com    | senha123  |
| Maria Souza      | maria@email.com   | senha456  |
| Carlos Oliveira  | carlos@email.com  | senha789  |

## Rotas

### Rotas públicas (sem autenticação)

#### `GET /health` — Health check

```
GET http://localhost:3000/health
```

Resposta:
```json
{
  "status": "ok",
  "uptime": 12.345,
  "timestamp": "2025-06-01T12:00:00.000Z"
}
```

#### `POST /auth/login` — Login

```
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "password": "senha123"
}
```

Resposta:
```json
{
  "message": "Login realizado com sucesso",
  "token": "eyJ1c2VySWQiOjEsImVtYWlsIjoiam9hb0...",
  "expiresIn": "5 minutos"
}
```

#### `POST /users` — Criar usuário

```
POST http://localhost:3000/users
Content-Type: application/json

{
  "name": "Novo Usuário",
  "email": "novo@email.com",
  "password": "minhasenha123"
}
```

Resposta:
```json
{
  "id": 4,
  "name": "Novo Usuário",
  "email": "novo@email.com",
  "createdAt": "2025-06-01T12:00:00.000Z"
}
```

### Rotas privadas (requer token Bearer)

Para acessar as rotas abaixo, adicione o header:
```
Authorization: Bearer <token_do_login>
```

#### `GET /users` — Listar todos os usuários

```
GET http://localhost:3000/users
Authorization: Bearer <token>
```

Resposta:
```json
[
  { "id": 1, "name": "João Silva", "email": "joao@email.com", "createdAt": "..." },
  { "id": 2, "name": "Maria Souza", "email": "maria@email.com", "createdAt": "..." }
]
```

#### `GET /users/:id` — Buscar usuário por ID

```
GET http://localhost:3000/users/1
Authorization: Bearer <token>
```

#### `PUT /users/:id` — Atualizar usuário

```
PUT http://localhost:3000/users/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "João Atualizado"
}
```

#### `DELETE /users/:id` — Remover usuário

```
DELETE http://localhost:3000/users/1
Authorization: Bearer <token>
```

#### `GET /users/:id/slow` — Buscar usuário (com delay)

```
GET http://localhost:3000/users/1/slow
Authorization: Bearer <token>
```

> Esta rota tem um **delay artificial de 3 segundos** — útil para testar timeouts.

## Bugs propositais para prática de QA

Esta API contém **erros propositais** que os alunos devem encontrar:

| # | Bug | Dica |
|---|-----|------|
| 1 | `POST /users` retorna status **200** em vez de **201** | Verifique o status code ao criar um usuário |
| 2 | `PUT /users/:id` aceita **body vazio** sem erro | Envie um PUT sem nenhum campo e veja o que acontece |
| 3 | `DELETE /users/:id` retorna mensagem **genérica** | A resposta não informa qual usuário foi removido |
| 4 | `GET /users/:id/slow` demora **3 segundos** para responder | Meça o tempo de resposta |
| 5 | Token **expira em 5 minutos** | Espere 5 min e tente usar o mesmo token |

## O que testar

- **Happy path**: criar, listar, atualizar, deletar com dados válidos
- **Validação**: enviar campos faltantes, emails inválidos, senhas curtas
- **Autenticação**: acessar rotas privadas sem token, com token inválido, com token expirado
- **Status codes**: verificar se cada rota retorna o código HTTP correto
- **Performance**: medir tempo de resposta das rotas normais vs `/slow`
- **Consistência**: verificar se as mensagens de erro são claras e detalhadas

## Estrutura do projeto

```
src/
├── main.ts                          # Bootstrap da aplicação
├── app.module.ts                    # Módulo raiz
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts           # POST /auth/login
│   ├── auth.service.ts              # Geração e validação de token
│   ├── auth.guard.ts                # Middleware de autenticação
│   └── dto/
│       └── login.dto.ts
├── users/
│   ├── users.module.ts
│   ├── users.controller.ts          # CRUD de usuários
│   ├── users.service.ts             # Lógica de negócio + dados em memória
│   ├── user.interface.ts
│   └── dto/
│       ├── create-user.dto.ts
│       └── update-user.dto.ts
├── health/
│   ├── health.module.ts
│   └── health.controller.ts         # GET /health
└── common/
    └── logger.middleware.ts          # Log de requisições no console
```

## Collection do Postman

Importe o arquivo `postman-collection.json` no Postman para ter todas as rotas prontas para teste.
