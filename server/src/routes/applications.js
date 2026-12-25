import { Router } from 'express';
import { list, create, update, remove } from '../controllers/applications.js';

const router = Router();
router.route('/').get(list).post(create);
router.route('/:id').patch(update).delete(remove);

export default router;
