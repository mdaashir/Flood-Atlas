import { Request, Response } from 'express';
import Alert, { IAlert } from '../models/Alert';
import { AlertSeverity } from '../types/enums';
import { logger } from '../utils/logger';
import { serializeAlert } from '../utils/serializers';

// @desc    Get all alerts
// @route   GET /api/alerts
// @access  Private
export const getAlerts = async (req: Request, res: Response) => {
  try {
    const alerts = await Alert.find({}).populate('createdBy', 'name');
    res.json(alerts.map(serializeAlert));
  } catch (error) {
    logger.error('Get alerts error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get alert by ID
// @route   GET /api/alerts/:id
// @access  Private
export const getAlertById = async (req: Request, res: Response) => {
  try {
    const alert = await Alert.findById(req.params.id).populate('createdBy', 'name');
    if (alert) {
      res.json(serializeAlert(alert));
    } else {
      res.status(404).json({ message: 'Alert not found' });
    }
  } catch (error) {
    logger.error('Get alert by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a new alert
// @route   POST /api/alerts
// @access  Private/Command Center/Admin
export const createAlert = async (req: Request, res: Response) => {
  try {
    const { title, message, severity, location, affectedAreas, expiresAt } = req.body;

    if (!title || !message || !severity) {
      return res.status(400).json({ message: 'Title, message, and severity are required' });
    }

    if (!Object.values(AlertSeverity).includes(severity as AlertSeverity)) {
      return res.status(400).json({
        message: `Invalid severity. Must be one of: ${Object.values(AlertSeverity).join(', ')}`,
      });
    }

    const alert = await Alert.create({
      title,
      message,
      severity,
      location,
      affectedAreas,
      expiresAt,
      createdBy: req.user?._id,
    });

    if (alert) {
      res.status(201).json(serializeAlert(alert));
    } else {
      res.status(400).json({ message: 'Invalid alert data' });
    }
  } catch (error) {
    logger.error('Create alert error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update alert
// @route   PUT /api/alerts/:id
// @access  Private/Command Center/Admin
export const updateAlert = async (req: Request, res: Response) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    const { title, message, severity, location, affectedAreas, expiresAt } = req.body;

    alert.title = title || alert.title;
    alert.message = message || alert.message;
    alert.severity = severity || alert.severity;
    alert.location = location || alert.location;
    alert.affectedAreas = affectedAreas !== undefined ? affectedAreas : alert.affectedAreas;
    alert.expiresAt = expiresAt || alert.expiresAt;
    alert.updatedBy = req.user?._id;

    const updatedAlert = await alert.save();
    res.json(serializeAlert(updatedAlert));
  } catch (error) {
    logger.error('Update alert error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Delete alert
// @route   DELETE /api/alerts/:id
// @access  Private/Admin
export const deleteAlert = async (req: Request, res: Response) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }
    await alert.deleteOne();
    res.json({ message: 'Alert removed' });
  } catch (error) {
    logger.error('Delete alert error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get alerts by severity
// @route   GET /api/alerts/severity/:severity
// @access  Private
export const getAlertsBySeverity = async (req: Request, res: Response) => {
  try {
    const alerts = await Alert.find({ severity: req.params.severity }).populate('createdBy', 'name');
    res.json(alerts.map(serializeAlert));
  } catch (error) {
    logger.error('Get alerts by severity error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Mark alert as read
// @route   PUT /api/alerts/:id/read
// @access  Private
export const markAlertAsRead = async (req: Request, res: Response) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.isRead = true;
    alert.updatedBy = req.user?._id;
    const updatedAlert = await alert.save();
    res.json(serializeAlert(updatedAlert));
  } catch (error) {
    logger.error('Mark alert as read error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Acknowledge alert
// @route   PUT /api/alerts/:id/acknowledge
// @access  Private
export const acknowledgeAlert = async (req: Request, res: Response) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.isRead = true;
    alert.acknowledged = true;
    alert.updatedBy = req.user?._id;
    const updatedAlert = await alert.save();
    res.json(serializeAlert(updatedAlert));
  } catch (error) {
    logger.error('Acknowledge alert error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
