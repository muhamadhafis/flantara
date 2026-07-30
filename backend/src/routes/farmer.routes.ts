import { Router } from 'express';
import { farmerController } from '../controllers/farmer.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorizeRole } from '../middleware/role.middleware';

const router = Router();

router.get('/', farmerController.getAll.bind(farmerController));
router.get('/:id', farmerController.getById.bind(farmerController));
router.put('/profile', authenticate, authorizeRole('PETANI'), farmerController.updateProfile.bind(farmerController));

export default router;
