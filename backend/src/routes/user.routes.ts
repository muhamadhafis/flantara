import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticate, userController.getProfile.bind(userController));
router.put('/me', authenticate, userController.updateProfile.bind(userController));

export default router;
