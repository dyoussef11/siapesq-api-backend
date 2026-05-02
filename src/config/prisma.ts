// src/config/prisma.ts
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

// 1. Cria o adaptador oficial passando a URL do banco
const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL as string 
});

// 2. Inicializa o Prisma entregando o adaptador a ele
const prisma = new PrismaClient({ adapter });

export default prisma;