import { Router } from 'express';
import { transactionController } from '../controllers/transaction.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorizeRole } from '../middleware/role.middleware';
import { validate } from '../middleware/validate.middleware';
import { createTransactionSchema, updateTransactionStatusSchema } from '../validators/transaction.schema';

const router = Router();

router.post('/', authenticate, authorizeRole('PEMBELI'), validate(createTransactionSchema), transactionController.create.bind(transactionController));
router.get('/', authenticate, transactionController.getAll.bind(transactionController));
router.get('/:id', authenticate, transactionController.getById.bind(transactionController));
router.put('/:id/status', authenticate, authorizeRole('PETANI', 'PEMBELI'), validate(updateTransactionStatusSchema), transactionController.updateStatus.bind(transactionController));

export default router;
