// src/api/routes/index.ts
import { Router } from 'express';
import specRoutes from './spec.routes';

const router = Router();

router.use('/spec', specRoutes);

export default router;
