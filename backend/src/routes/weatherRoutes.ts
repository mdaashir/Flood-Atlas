import express from 'express';
import {
  getWeatherForecasts,
  getLatestWeatherForecast,
  createWeatherForecast,
} from '../controllers/weatherController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { UserRole } from '../types/enums';

const router = express.Router();

// Protected routes
router.use(authenticate);

router.route('/')
  .get(getWeatherForecasts)
  .post(authorize(UserRole.COMMAND_CENTER, UserRole.ADMIN), createWeatherForecast);

router.route('/latest').get(getLatestWeatherForecast);

export default router;
