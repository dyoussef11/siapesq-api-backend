// src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import { registerUserService, loginUserService } from '../services/auth.service';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    await registerUserService(name, email, password);
    res.status(201).json({ message: "Usuário criado com sucesso!" });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const token = await loginUserService(email, password);
    res.status(200).json({ token });
  } catch (error: any) {
    res.status(401).json({ error: error.message }); // 401 = Não Autorizado
  }
};