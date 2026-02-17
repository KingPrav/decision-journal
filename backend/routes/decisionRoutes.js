import express from 'express';
import {
  createDecision,
  getDecisions,
  getDecisionById,
  updateDecision,
  deleteDecision,
  reviewDecision,
} from '../controllers/decisionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getDecisions).post(createDecision);
router.route('/:id').get(getDecisionById).put(updateDecision).delete(deleteDecision);
router.put('/:id/review', reviewDecision);

export default router;
