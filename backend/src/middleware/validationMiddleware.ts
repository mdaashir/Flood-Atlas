import { Request, Response, NextFunction } from 'express';
import { UserRole } from '../types/enums';
import { logger } from '../utils/logger';

// Helper function to validate email format
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Helper function to validate password strength
const isStrongPassword = (password: string): boolean => {
  // Require at least 6 characters
  return password.length >= 6;
};

// User validation middleware
export const validateUserCreate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role, organization } = req.body;

    // Check required fields
    if (!name || !email || !password || !organization) {
      return res.status(400).json({ message: 'Name, email, password, and organization are required' });
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Validate password strength
    if (!isStrongPassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Validate role if provided
    if (role && !Object.values(UserRole).includes(role as UserRole)) {
      return res.status(400).json({ 
        message: `Invalid role. Must be one of: ${Object.values(UserRole).join(', ')}` 
      });
    }

    next();
  } catch (error) {
    logger.error('User validation error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const validateUserUpdate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, role } = req.body;

    // Validate email format if provided
    if (email && !isValidEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Validate password strength if provided
    if (password && !isStrongPassword(password)) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // Validate role if provided
    if (role && !Object.values(UserRole).includes(role as UserRole)) {
      return res.status(400).json({ 
        message: `Invalid role. Must be one of: ${Object.values(UserRole).join(', ')}` 
      });
    }

    next();
  } catch (error) {
    logger.error('User update validation error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}; 