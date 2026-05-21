import { Router } from 'express';
import productRoutes from './productRoutes.js';

const router = Router();

router.use('/api/products', productRoutes);

export default router;