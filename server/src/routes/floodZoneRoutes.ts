import express from 'express';
import {
  getFloodZones,
  getFloodZoneById,
  createFloodZone,
  updateFloodZone,
  deleteFloodZone,
  getFloodZonesByRiskLevel
} from '../controllers/floodZoneController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getFloodZones)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createFloodZone);

router.route('/risk-level/:level')
  .get(getFloodZonesByRiskLevel);

router.route('/:id')
  .get(getFloodZoneById)
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateFloodZone)
  .delete(authorize(UserRole.ADMIN), deleteFloodZone);

export default router; 