import express from 'express';
import {
  getStatsSummary,
  getStatsHistory,
  createStats,
} from '../controllers/statsController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getStatsSummary)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createStats);

router.route('/history').get(getStatsHistory);

export default router;
