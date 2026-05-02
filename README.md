
# 🌿 SIAPESQ API - Desafio Técnico Backend

Uma API RESTful desenvolvida em **Node.js** com **TypeScript** para o gerenciamento, análise e registro de dados de espécies, simulando o ambiente do SIAPESQ.

## 🚀 Tecnologias e Arquitetura

Este projeto foi construído focando em código limpo, separação de responsabilidades (MVC/Services) e segurança "Zero-Trust".

- **Core:** Node.js, Express, TypeScript
- **Banco de Dados:** PostgreSQL
- **ORM:** Prisma (com `@prisma/adapter-pg` para máxima performance)
- **Segurança & Validação:** JWT (JSON Web Tokens) para autenticação e `Zod` para validação rigorosa de dados.
- **Integração Externa:** Consumo da API pública [Open-Meteo](https://open-meteo.com/) de forma assíncrona para enriquecimento automático de dados climáticos (temperatura) com base na geolocalização da espécie no momento do registro.

## ⚙️ Como rodar o projeto localmente

### 1. Pré-requisitos
- Node.js (v18 ou superior)
- PostgreSQL rodando localmente (ex: pgAdmin)

### 2. Instalação
Clone este repositório e instale as dependências:
```bash
git clone <url-do-seu-repositorio>
cd desafio-siapesq-api
npm install
```

### 3. Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto e preencha com as suas credenciais:
```env
DATABASE_URL="postgresql://SEU_USUARIO:SUA_SENHA@localhost:5432/siapesq_db?schema=public"
JWT_SECRET="minha_chave_super_secreta_siapesq"
```
*(Nota: Certifique-se de criar um banco de dados vazio chamado `siapesq_db` no seu PostgreSQL).*

### 4. Configuração do Banco de Dados
Execute as migrações para criar as tabelas e gere o cliente do Prisma:
```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Iniciando o Servidor
```bash
npm run dev
```
A API estará rodando em `http://localhost:3000`.

---

## 🧪 Como Testar a API (Postman)

Para facilitar a avaliação, a Collection completa do Postman está inclusa no projeto.

1. Abra o Postman.
2. Vá em **Import** e selecione o arquivo `siapesq-api.postman_collection.json` localizado na raiz deste repositório.
3. As rotas estão organizadas nas pastas `Auth` e `Species`.

**Fluxo de Teste Recomendado:**
1. Crie um usuário na rota `POST /auth/register`.
2. Faça login na rota `POST /auth/login` para receber seu Token JWT. O Postman salvará este token automaticamente nas variáveis da coleção.
3. Teste o cadastro de espécies enviando um `POST /species`. O token JWT (salvo no passo anterior) é injetado automaticamente na requisição de cadastro.
4. Explore as rotas abertas de listagem, testando os filtros dinâmicos (`?category=Mamífero`, `?name=lobo`) e a rota de estatísticas matemáticas (`/species/stats`).

---
Desenvolvido por **Daniel Youssef** para o desafio técnico da SIAPESQ.
