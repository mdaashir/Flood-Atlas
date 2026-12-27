import express from 'express';
import { 
  getUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser,
  loginUser,
  getCurrentUser
} from '../controllers/userController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { validateUserCreate, validateUserUpdate } from '../middleware/validationMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();
const adminOnly = authorize(UserRole.ADMIN);

// Public routes
router.post('/login', loginUser);

// Protected routes
router.use(authenticate);

router.route('/')
  .get(adminOnly, getUsers)
  .post(adminOnly, validateUserCreate, createUser);

router.route('/me')
  .get(getCurrentUser);

router.route('/:id')
  .get(adminOnly, getUserById)
  .put(adminOnly, validateUserUpdate, updateUser)
  .delete(adminOnly, deleteUser);

export default router; 