import { Request, Response } from 'express';
import FloodRiskZone, { IFloodRiskZone } from '../models/FloodRiskZone';
import { RiskLevel } from '../types/enums';
import { logger } from '../utils/logger';
import { serializeFloodRiskZone } from '../utils/serializers';

// @desc    Get all flood risk zones
// @route   GET /api/flood-zones
// @access  Private
export const getFloodZones = async (req: Request, res: Response) => {
  try {
    const floodZones = await FloodRiskZone.find({})
      .populate('criticalInfrastructure', 'name type status')
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');
    
    res.json(floodZones.map(serializeFloodRiskZone));
  } catch (error) {
    logger.error('Get flood zones error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get flood risk zone by ID
// @route   GET /api/flood-zones/:id
// @access  Private
export const getFloodZoneById = async (req: Request, res: Response) => {
  try {
    const floodZone = await FloodRiskZone.findById(req.params.id)
      .populate('criticalInfrastructure')
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');

    if (floodZone) {
      res.json(serializeFloodRiskZone(floodZone));
    } else {
      res.status(404).json({ message: 'Flood risk zone not found' });
    }
  } catch (error) {
    logger.error('Get flood zone by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get flood risk zones by risk level
// @route   GET /api/flood-zones/risk-level/:level
// @access  Private
export const getFloodZonesByRiskLevel = async (req: Request, res: Response) => {
  try {
    const level = req.params.level.toUpperCase();
    
    // Validate risk level
    if (!Object.values(RiskLevel).includes(level as RiskLevel)) {
      return res.status(400).json({ 
        message: `Invalid risk level. Must be one of: ${Object.values(RiskLevel).join(', ')}` 
      });
    }
    
    const floodZones = await FloodRiskZone.find({ level })
      .populate('criticalInfrastructure', 'name type status')
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');
    
    res.json(floodZones.map(serializeFloodRiskZone));
  } catch (error) {
    logger.error('Get flood zones by risk level error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a flood risk zone
// @route   POST /api/flood-zones
// @access  Private/Command Center/Admin
export const createFloodZone = async (req: Request, res: Response) => {
  try {
    const {
      name,
      level,
      geometry,
      affectedPopulation,
      criticalInfrastructure,
      description,
      startDate,
      endDate
    } = req.body;

    // Validate required fields
    if (!name || !level || !geometry) {
      return res.status(400).json({ message: 'Name, risk level, and geometry are required' });
    }

    // Validate risk level
    if (!Object.values(RiskLevel).includes(level as RiskLevel)) {
      return res.status(400).json({ 
        message: `Invalid risk level. Must be one of: ${Object.values(RiskLevel).join(', ')}` 
      });
    }

    // Create new flood risk zone
    const floodZone = await FloodRiskZone.create({
      name,
      level,
      geometry,
      affectedPopulation,
      criticalInfrastructure,
      description,
      startDate,
      endDate,
      createdBy: req.user._id
    });

    if (floodZone) {
      res.status(201).json(serializeFloodRiskZone(floodZone));
    } else {
      res.status(400).json({ message: 'Invalid flood risk zone data' });
    }
  } catch (error) {
    logger.error('Create flood zone error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update a flood risk zone
// @route   PUT /api/flood-zones/:id
// @access  Private/Command Center/Admin
export const updateFloodZone = async (req: Request, res: Response) => {
  try {
    const floodZone = await FloodRiskZone.findById(req.params.id);

    if (!floodZone) {
      return res.status(404).json({ message: 'Flood risk zone not found' });
    }

    const {
      name,
      level,
      geometry,
      affectedPopulation,
      criticalInfrastructure,
      description,
      startDate,
      endDate
    } = req.body;

    // Update flood risk zone fields
    if (name) floodZone.name = name;
    if (level) {
      // Validate risk level
      if (!Object.values(RiskLevel).includes(level as RiskLevel)) {
        return res.status(400).json({ 
          message: `Invalid risk level. Must be one of: ${Object.values(RiskLevel).join(', ')}` 
        });
      }
      floodZone.level = level;
    }
    if (geometry) floodZone.geometry = geometry;
    if (affectedPopulation !== undefined) floodZone.affectedPopulation = affectedPopulation;
    if (criticalInfrastructure) floodZone.criticalInfrastructure = criticalInfrastructure;
    if (description) floodZone.description = description;
    if (startDate) floodZone.startDate = new Date(startDate);
    if (endDate) floodZone.endDate = new Date(endDate);
    floodZone.updatedBy = req.user._id;

    const updatedFloodZone = await floodZone.save();

    res.json(serializeFloodRiskZone(updatedFloodZone));
  } catch (error) {
    logger.error('Update flood zone error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Delete a flood risk zone
// @route   DELETE /api/flood-zones/:id
// @access  Private/Admin
export const deleteFloodZone = async (req: Request, res: Response) => {
  try {
    const floodZone = await FloodRiskZone.findById(req.params.id);

    if (floodZone) {
      await floodZone.deleteOne();
      res.json({ message: 'Flood risk zone removed' });
    } else {
      res.status(404).json({ message: 'Flood risk zone not found' });
    }
  } catch (error) {
    logger.error('Delete flood zone error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}; 