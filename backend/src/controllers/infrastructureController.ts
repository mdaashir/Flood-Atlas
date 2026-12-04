import { Request, Response } from 'express';
import Infrastructure, { IInfrastructure } from '../models/Infrastructure';
import { InfrastructureType, InfrastructureStatus } from '../types/enums';
import { logger } from '../utils/logger';
import { serializeInfrastructure } from '../utils/serializers';

// @desc    Get all infrastructure
// @route   GET /api/infrastructure
// @access  Private
export const getInfrastructures = async (req: Request, res: Response) => {
  try {
    const infrastructures = await Infrastructure.find({}).populate('createdBy', 'name');
    res.json(infrastructures.map(serializeInfrastructure));
  } catch (error) {
    logger.error('Get infrastructures error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get infrastructure by ID
// @route   GET /api/infrastructure/:id
// @access  Private
export const getInfrastructureById = async (req: Request, res: Response) => {
  try {
    const infrastructure = await Infrastructure.findById(req.params.id).populate('createdBy', 'name');
    if (infrastructure) {
      res.json(serializeInfrastructure(infrastructure));
    } else {
      res.status(404).json({ message: 'Infrastructure not found' });
    }
  } catch (error) {
    logger.error('Get infrastructure by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a new infrastructure
// @route   POST /api/infrastructure
// @access  Private/Command Center/Admin
export const createInfrastructure = async (req: Request, res: Response) => {
  try {
    const {
      name,
      type,
      location,
      status,
      capacity,
      contact,
      address,
      description,
      floodRiskZone,
    } = req.body;

    if (!name || !type || !location) {
      return res.status(400).json({ message: 'Name, type, and location are required' });
    }

    if (!Object.values(InfrastructureType).includes(type as InfrastructureType)) {
      return res.status(400).json({
        message: `Invalid infrastructure type. Must be one of: ${Object.values(InfrastructureType).join(', ')}`,
      });
    }

    const infrastructure = await Infrastructure.create({
      name,
      type,
      location,
      status: status || InfrastructureStatus.OPERATIONAL,
      capacity,
      contact,
      address,
      description,
      floodRiskZone,
      createdBy: req.user?._id,
    });

    if (infrastructure) {
      res.status(201).json(serializeInfrastructure(infrastructure));
    } else {
      res.status(400).json({ message: 'Invalid infrastructure data' });
    }
  } catch (error) {
    logger.error('Create infrastructure error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update infrastructure
// @route   PUT /api/infrastructure/:id
// @access  Private/Command Center/Admin
export const updateInfrastructure = async (req: Request, res: Response) => {
  try {
    const infrastructure = await Infrastructure.findById(req.params.id);
    if (!infrastructure) {
      return res.status(404).json({ message: 'Infrastructure not found' });
    }

    const {
      name,
      type,
      location,
      status,
      capacity,
      contact,
      address,
      description,
      floodRiskZone,
    } = req.body;

    infrastructure.name = name || infrastructure.name;
    infrastructure.type = type || infrastructure.type;
    infrastructure.location = location || infrastructure.location;
    infrastructure.status = status || infrastructure.status;
    infrastructure.capacity = capacity !== undefined ? capacity : infrastructure.capacity;
    infrastructure.contact = contact !== undefined ? contact : infrastructure.contact;
    infrastructure.address = address !== undefined ? address : infrastructure.address;
    infrastructure.description = description !== undefined ? description : infrastructure.description;
    infrastructure.floodRiskZone = floodRiskZone !== undefined ? floodRiskZone : infrastructure.floodRiskZone;
    infrastructure.updatedBy = req.user?._id;

    const updatedInfrastructure = await infrastructure.save();
    res.json(serializeInfrastructure(updatedInfrastructure));
  } catch (error) {
    logger.error('Update infrastructure error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Delete infrastructure
// @route   DELETE /api/infrastructure/:id
// @access  Private/Admin
export const deleteInfrastructure = async (req: Request, res: Response) => {
  try {
    const infrastructure = await Infrastructure.findById(req.params.id);
    if (!infrastructure) {
      return res.status(404).json({ message: 'Infrastructure not found' });
    }
    await infrastructure.deleteOne();
    res.json({ message: 'Infrastructure removed' });
  } catch (error) {
    logger.error('Delete infrastructure error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
