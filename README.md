# Webhook Inspector - Monorepo

## 📝 Descrição

Um webhook inspector é uma ferramenta usada para receber, visualizar e testar webhooks enviados por outras aplicações — ou seja, ele funciona como um “ouvinte temporário” que mostra o que exatamente está sendo enviado em uma requisição HTTP por um sistema externo.

Este projeto é um monorepo que contém duas partes principais: a API (backend) e a interface web (frontend).

## 🚀 API (Backend)

### Tecnologias Utilizadas

- Node.js
- Fastify
- Typescript
- Zod para validação
- Swagger para documentação
- Drizzle ORM

### Como Executar

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 20.x ou superior)
- npm ou pnpm instalado globalmente
- Um servidor de banco de dados [PostgreSQL](https://www.postgresql.org/download/) em execução. (Caso tiver o docker instalado é possível
  executar o banco de dados com o docker-compose.yml, utilizando o comando "docker compose up").

### 1. Navegue até o diretório da API

```bash
cd api
```

### 2. Instalar as Dependências

```bash
pnpm install
```

### 3. Configurar as Variáveis de Ambiente

Crie um arquivo `.env` na raiz da pasta `api`, baseando-se no arquivo `src/env.ts`. Ele deve conter as variáveis presentes naquele arquivo.

### 4. Executar as Migrações do Banco de Dados

Com o Drizzle, você precisa aplicar o schema ao seu banco de dados.

```bash
pnpm run db:generate
```

```bash
pnpm run db:migrate
```

Se desejar popular o banco de dados para teste, basta executar o seed.

```bash
pnpm run db:seed
```

### 5. Iniciar o Servidor

```bash
pnpm run dev
```

O servidor estará em execução em `http://localhost:3333`. Você pode verificar a documentação da API acessando `http://localhost:3333/docs`.

---

## ✨ Interface Web (Frontend)

### Tecnologias Utilizadas

- React
- Typescript
- Vite
- Tanstack Router
- Tanstack Query
- Tailwind CSS
- Radix UI
- Integração com IA com AI SDK

### Como Executar

1.  **Navegue até o diretório da web:**

    ```shell
    cd web
    ```

2.  **Instale as dependências:**

    ```shell
    pnpm install
    ```

3.  **Execute a interface web:**

    ```shell
    pnpm run dev
    ```

4.  Abra seu navegador e acesse `http://localhost:5173` para ver a aplicação em funcionamento.
