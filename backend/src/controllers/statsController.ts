import { Request, Response } from 'express';
import Stats, { IStats } from '../models/Stats';
import { logger } from '../utils/logger';
import { serializeStats } from '../utils/serializers';

// @desc    Get current statistics
// @route   GET /api/stats
// @access  Private
export const getStatsSummary = async (req: Request, res: Response) => {
  try {
    const stats = await Stats.findOne({}).sort({ date: -1 }).populate('updatedBy', 'name');
    if (stats) {
      res.json(serializeStats(stats));
    } else {
      res.status(404).json({ message: 'No statistics found' });
    }
  } catch (error) {
    logger.error('Get stats summary error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get statistics history
// @route   GET /api/stats/history
// @access  Private
export const getStatsHistory = async (req: Request, res: Response) => {
  try {
    const history = await Stats.find({}).sort({ date: -1 }).populate('updatedBy', 'name');
    res.json(history.map(serializeStats));
  } catch (error) {
    logger.error('Get stats history error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create/update statistics
// @route   POST /api/stats
// @access  Private/Command Center/Admin
export const createStats = async (req: Request, res: Response) => {
  try {
    const { affectedPopulation, evacuees, deployedResources, activeAlerts, rescueOperations, date, region } = req.body;

    if (affectedPopulation === undefined || evacuees === undefined || deployedResources === undefined || activeAlerts === undefined || rescueOperations === undefined) {
      return res.status(400).json({ message: 'All statistic fields are required' });
    }

    const stats = await Stats.create({
      affectedPopulation,
      evacuees,
      deployedResources,
      activeAlerts,
      rescueOperations,
      date: date || new Date(),
      region,
      updatedBy: req.user?._id,
    });

    if (stats) {
      res.status(201).json(serializeStats(stats));
    } else {
      res.status(400).json({ message: 'Invalid statistics data' });
    }
  } catch (error) {
    logger.error('Create stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
