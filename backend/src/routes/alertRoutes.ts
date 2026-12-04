import express from 'express';
import {
  getAlerts,
  getAlertById,
  createAlert,
  updateAlert,
  deleteAlert,
  getAlertsBySeverity,
  markAlertAsRead,
  acknowledgeAlert,
} from '../controllers/alertController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getAlerts)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createAlert);

router.route('/:id')
  .get(getAlertById)
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateAlert)
  .delete(authorize(UserRole.ADMIN), deleteAlert);

router.route('/severity/:severity').get(getAlertsBySeverity);
router.route('/:id/read').put(markAlertAsRead);
router.route('/:id/acknowledge').put(acknowledgeAlert);

export default router;
