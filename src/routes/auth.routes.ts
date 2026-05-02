// src/routes/auth.routes.ts
import { Router } from 'express';
import { register, login } from '../controllers/auth.controller';
import { validate } from '../middlewares/validation.middleware';
import { registerUserSchema, loginUserSchema } from '../schemas/auth.schema';

const router = Router();


router.post('/register', validate(registerUserSchema), register);
router.post('/login', validate(loginUserSchema), login);

export default router;