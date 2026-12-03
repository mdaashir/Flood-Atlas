import express from 'express';
import {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
  updateResourceStatus,
  getResourcesByType,
  getResourcesByStatus,
} from '../controllers/resourceController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getResources)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createResource);

router.route('/:id')
  .get(getResourceById)
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateResource)
  .delete(authorize(UserRole.ADMIN), deleteResource);

router.route('/:id/status')
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateResourceStatus);

router.route('/type/:type').get(getResourcesByType);
router.route('/status/:status').get(getResourcesByStatus);

export default router;
