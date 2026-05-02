// src/schemas/auth.schema.ts
import { z } from 'zod';

// Schema para o Cadastro (Register)
export const registerUserSchema = z.object({
  body: z.object({
    name: z.string({ 
      message: "O nome é obrigatório." 
    }).min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
    
    email: z.string({ 
      message: "O e-mail é obrigatório." 
    }).email({ message: "Formato de e-mail inválido. Exemplo correto: usuario@email.com" }),
    
    password: z.string({ 
      message: "A senha é obrigatória." 
    }).min(6, { message: "A senha deve ter pelo menos 6 caracteres para sua segurança." })
  })
});

// Schema para o Login
export const loginUserSchema = z.object({
  body: z.object({
    email: z.string({ 
      message: "O e-mail é obrigatório." 
    }).email({ message: "Formato de e-mail inválido." }),
    
    password: z.string({ 
      message: "A senha é obrigatória." 
    })
  })
});