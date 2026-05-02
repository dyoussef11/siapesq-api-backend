// src/app.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import speciesRoutes from './routes/species.routes'; 
import authRoutes from './routes/auth.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ message: 'SIAPESQ API está online!' });
});


app.use('/species', speciesRoutes);
app.use('/auth', authRoutes);

export default app;