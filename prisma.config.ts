import type { PrismaConfig } from '@prisma/config';
import 'dotenv/config'; 

export default {
  schema: './prisma/schema.prisma',
   
  datasource: {
    // O "as string" promete ao TypeScript que a URL existe
    url: process.env.DATABASE_URL as string, 
  },
} satisfies PrismaConfig;