// src/middlewares/validation.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';


export const validate = (schema: z.ZodTypeAny) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      return next(); 
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          message: "Erro de validação dos dados.",
          
          errors: error.issues.map((err: any) => ({
            campo: err.path.join('.'),
            mensagem: err.message
          }))
        });
      }
      return res.status(500).json({ message: "Erro interno do servidor." });
    }
  };
};