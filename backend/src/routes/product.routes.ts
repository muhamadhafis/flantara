import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorizeRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { createProductSchema, updateProductSchema } from '../validators/product.schema';

const router = Router();

router.get('/', productController.getAll.bind(productController));
router.get('/trends', productController.getTrends.bind(productController));
router.get('/pre-order', productController.getPreOrder.bind(productController));
router.get('/recommendations', authenticate, productController.getRecommendations.bind(productController));
router.get('/trending-farmers', productController.getTrendingFarmers.bind(productController));
router.get('/:id', productController.getById.bind(productController));

router.post('/', authenticate, authorizeRole('PETANI'), validate(createProductSchema), productController.create.bind(productController));
router.put('/:id', authenticate, authorizeRole('PETANI'), validate(updateProductSchema), productController.update.bind(productController));
router.delete('/:id', authenticate, authorizeRole('PETANI'), productController.delete.bind(productController));

export default router;
