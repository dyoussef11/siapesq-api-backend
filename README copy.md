
# 🌿 SIAPESQ API - Gerenciamento de Espécies

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=flat&logo=Prisma&logoColor=white)](https://www.prisma.io/)

API RESTful desenvolvida para o desafio técnico da **SIAPESQ**. O sistema permite o registro georreferenciado de espécies, integrando dados meteorológicos em tempo real e fornecendo análises estatísticas para pesquisadores.

## 🚀 Diferenciais Técnicos

- **Arquitetura Layered (Camadas):** Separação clara entre Rotas, Controllers, Services e Middlewares, facilitando a manutenção e testes.
- **Segurança Blindada:** Implementação de JWT com fluxo de expiração e Middlewares de autenticação "Zero-Trust".
- **Validação de Schema:** Uso do `Zod` para garantir a integridade dos dados antes mesmo de chegarem ao banco de dados (Fail-Fast).
- **Integração Inteligente:** Consumo da API [Open-Meteo](https://open-meteo.com/) para capturar a temperatura local no exato momento do cadastro da espécie, sem necessidade de entrada manual.

## 🛠️ Tecnologias

- **Runtime:** Node.js + TypeScript
- **Framework:** Express
- **ORM:** Prisma
- **Banco de Dados:** PostgreSQL
- **Segurança:** BCrypt (Hash de senhas) e JSON Web Token (Autenticação)
- **Documentação de Testes:** Postman Collection (Inclusa no repositório)

## 📁 Estrutura do Projeto
```text
src/
 ├── config/      # Configurações de banco (Prisma) e variáveis
 ├── controllers/ # Orquestração das requisições
 ├── middlewares/ # Autenticação e Validação de schemas
 ├── routes/      # Definição dos endpoints
 ├── schemas/     # Definições de validação Zod
 ├── services/    # Lógica de negócio e integrações externas
 └── app.ts       # Inicialização do servidor
```

## ⚙️ Instalação e Execução

### 1. Clonar e Instalar
```bash
git clone <url-do-seu-repositorio>
cd siapesq-api-backend
npm install
```

### 2. Configurar Variáveis (`.env`)
Crie um arquivo `.env` na raiz:
```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/siapesq_db?schema=public"
JWT_SECRET="sua_chave_secreta_aqui"
```

### 3. Migrações e Banco de Dados
```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Rodar em Desenvolvimento
```bash
npm run dev
```

---

## 🛣️ Endpoints Principais

### Autenticação (Público)
- `POST /auth/register` - Cria novo pesquisador.
- `POST /auth/login` - Retorna Token JWT.

### Espécies (Protegido 🔒)
- `POST /species` - Cadastro de espécie (Requer Latitude/Longitude).

### Consultas (Público)
- `GET /species` - Listagem completa.
- `GET /species?category=Mamífero` - Filtro por categoria.
- `GET /species?name=lobo` - Busca textual.
- `GET /species/stats` - Relatório quantitativo por categoria.

---

## 🧪 Testes via Postman

1. Importe o arquivo `SIAPESQ API.postman_collection.json` no seu Postman.
2. Execute o **Login**. O token será salvo automaticamente na variável `{{token}}` da coleção.
3. As requisições subsequentes já estão configuradas para herdar essa autenticação.

---
Desenvolvido com foco em excelência técnica por **Daniel Youssef**.

