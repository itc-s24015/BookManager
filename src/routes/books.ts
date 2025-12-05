import { Router } from 'express';
import * as ctrl from '../controllers/bookController.js';
import { ensureAuthenticated } from '../middlewares/auth.js';
import { createBookValidators } from '../validators/bookValidator.js';

const router = Router();

router.get('/', ctrl.listBooks);
router.post('/', ensureAuthenticated, createBookValidators, ctrl.createBook);
router.get('/:id', ctrl.getBook);
router.put('/:id', ensureAuthenticated, createBookValidators, ctrl.updateBook);
router.delete('/:id', ensureAuthenticated, ctrl.deleteBook);

export default router;