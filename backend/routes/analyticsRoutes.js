import express from 'express';
import { getSummary, getTrends, getCategories } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.get('/summary', getSummary);
router.get('/trends', getTrends);
router.get('/categories', getCategories);

export default router;
