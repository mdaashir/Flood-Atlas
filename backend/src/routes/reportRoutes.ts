import express from 'express';
import {
  getReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
  getReportsByType,
  getReportsByStatus,
  updateReportStatus,
} from '../controllers/reportController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getReports)
  .post(createReport);

router.route('/:id')
  .get(getReportById)
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateReport)
  .delete(authorize(UserRole.ADMIN), deleteReport);

router.route('/type/:type').get(getReportsByType);
router.route('/status/:status').get(getReportsByStatus);
router.route('/:id/status').put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateReportStatus);

export default router;
