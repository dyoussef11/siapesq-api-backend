// src/services/auth.service.ts
import prisma from '../config/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// 1. Serviço para criar um novo usuário
export const registerUserService = async (name: string, email: string, passwordString: string) => {
  
  const userExists = await prisma.user.findUnique({ where: { email } });
  if (userExists) throw new Error("Email já cadastrado.");

  
  const hashedPassword = await bcrypt.hash(passwordString, 10);


  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  return user;
};

// 2. Serviço para fazer Login e gerar o Token JWT
export const loginUserService = async (email: string, passwordString: string) => {
  
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Credenciais inválidas.");

  
  const isPasswordValid = await bcrypt.compare(passwordString, user.password);
  if (!isPasswordValid) throw new Error("Credenciais inválidas.");

  
  const token = jwt.sign(
    { id: user.id, email: user.email }, // Dados que vão dentro do crachá
    process.env.JWT_SECRET as string,   // A assinatura do servidor
    { expiresIn: '24h' }
  );

  return token;
};