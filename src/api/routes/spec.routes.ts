// src/api/routes/spec.routes.ts
import { Router } from 'express';
import { importSpec } from '../controllers/spec.controller';

const router = Router();

// POST /spec/import
router.post('/import', importSpec);

export default router;
