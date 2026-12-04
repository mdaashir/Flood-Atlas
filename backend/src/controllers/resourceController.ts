import { Request, Response } from 'express';
import Resource, { IResource } from '../models/Resource';
import { ResourceType, ResourceStatus } from '../types/enums';
import { logger } from '../utils/logger';
import { serializeResource } from '../utils/serializers';

// @desc    Get all resources
// @route   GET /api/resources
// @access  Private
export const getResources = async (req: Request, res: Response) => {
  try {
    const resources = await Resource.find({}).populate('createdBy', 'name');
    res.json(resources.map(serializeResource));
  } catch (error) {
    logger.error('Get resources error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get resource by ID
// @route   GET /api/resources/:id
// @access  Private
export const getResourceById = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('createdBy', 'name');
    if (resource) {
      res.json(serializeResource(resource));
    } else {
      res.status(404).json({ message: 'Resource not found' });
    }
  } catch (error) {
    logger.error('Get resource by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a new resource
// @route   POST /api/resources
// @access  Private/Command Center/Admin
export const createResource = async (req: Request, res: Response) => {
  try {
    const {
      name,
      type,
      quantity,
      location,
      status,
      assignedTo,
      capacity,
      description,
      lastMaintenance,
      nextMaintenance,
    } = req.body;

    if (!name || !type || quantity === undefined || !location) {
      return res.status(400).json({ message: 'Name, type, quantity, and location are required' });
    }

    if (!Object.values(ResourceType).includes(type as ResourceType)) {
      return res.status(400).json({
        message: `Invalid resource type. Must be one of: ${Object.values(ResourceType).join(', ')}`,
      });
    }

    const resource = await Resource.create({
      name,
      type,
      quantity,
      location,
      status: status || ResourceStatus.AVAILABLE,
      assignedTo,
      capacity,
      description,
      lastMaintenance,
      nextMaintenance,
      createdBy: req.user?._id,
    });

    if (resource) {
      res.status(201).json(serializeResource(resource));
    } else {
      res.status(400).json({ message: 'Invalid resource data' });
    }
  } catch (error) {
    logger.error('Create resource error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update resource
// @route   PUT /api/resources/:id
// @access  Private/Command Center/Admin
export const updateResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    const {
      name,
      type,
      quantity,
      location,
      status,
      assignedTo,
      capacity,
      description,
      lastMaintenance,
      nextMaintenance,
    } = req.body;

    resource.name = name || resource.name;
    resource.type = type || resource.type;
    resource.quantity = quantity !== undefined ? quantity : resource.quantity;
    resource.location = location || resource.location;
    resource.status = status || resource.status;
    resource.assignedTo = assignedTo !== undefined ? assignedTo : resource.assignedTo;
    resource.capacity = capacity !== undefined ? capacity : resource.capacity;
    resource.description = description !== undefined ? description : resource.description;
    resource.lastMaintenance = lastMaintenance || resource.lastMaintenance;
    resource.nextMaintenance = nextMaintenance || resource.nextMaintenance;
    resource.updatedBy = req.user?._id;

    const updatedResource = await resource.save();
    res.json(serializeResource(updatedResource));
  } catch (error) {
    logger.error('Update resource error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
// @access  Private/Admin
export const deleteResource = async (req: Request, res: Response) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    await resource.deleteOne();
    res.json({ message: 'Resource removed' });
  } catch (error) {
    logger.error('Delete resource error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Update resource status
// @route   PUT /api/resources/:id/status
// @access  Private/Command Center/Admin
export const updateResourceStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    if (!Object.values(ResourceStatus).includes(status as ResourceStatus)) {
      return res.status(400).json({
        message: `Invalid resource status. Must be one of: ${Object.values(ResourceStatus).join(', ')}`,
      });
    }

    resource.status = status as ResourceStatus;
    resource.updatedBy = req.user?._id;
    const updatedResource = await resource.save();
    res.json(serializeResource(updatedResource));
  } catch (error) {
    logger.error('Update resource status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get resources by type
// @route   GET /api/resources/type/:type
// @access  Private
export const getResourcesByType = async (req: Request, res: Response) => {
  try {
    const resources = await Resource.find({ type: req.params.type }).populate('createdBy', 'name');
    res.json(resources.map(serializeResource));
  } catch (error) {
    logger.error('Get resources by type error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get resources by status
// @route   GET /api/resources/status/:status
// @access  Private
export const getResourcesByStatus = async (req: Request, res: Response) => {
  try {
    const resources = await Resource.find({ status: req.params.status }).populate('createdBy', 'name');
    res.json(resources.map(serializeResource));
  } catch (error) {
    logger.error('Get resources by status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
