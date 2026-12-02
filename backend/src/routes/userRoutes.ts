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
import { authenticate } from '../middleware/authMiddleware';
import { validateUserCreate, validateUserUpdate } from '../middleware/validationMiddleware';

const router = express.Router();

// Public routes
router.post('/login', loginUser);

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getUsers)
  .post(validateUserCreate, createUser);

router.route('/me')
  .get(getCurrentUser);

router.route('/:id')
  .get(getUserById)
  .put(validateUserUpdate, updateUser)
  .delete(deleteUser);

export default router; 