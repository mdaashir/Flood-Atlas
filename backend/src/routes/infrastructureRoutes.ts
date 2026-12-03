import express from 'express';
import {
  getInfrastructures,
  getInfrastructureById,
  createInfrastructure,
  updateInfrastructure,
  deleteInfrastructure,
} from '../controllers/infrastructureController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getInfrastructures)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createInfrastructure);

router.route('/:id')
  .get(getInfrastructureById)
  .put(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), updateInfrastructure)
  .delete(authorize(UserRole.ADMIN), deleteInfrastructure);

export default router;
