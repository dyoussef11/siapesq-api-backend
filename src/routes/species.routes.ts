import { Router } from 'express';
import { createSpecies, getSpecies, getSpeciesStats } from '../controllers/species.controller';
import { validate } from '../middlewares/validation.middleware';
import { createSpeciesSchema } from '../schemas/species.schema';
import { verifyToken } from '../middlewares/auth.middleware';

const router = Router();


router.get('/stats', getSpeciesStats);


router.get('/', getSpecies);


router.post('/', verifyToken, validate(createSpeciesSchema), createSpecies);

export default router;