import mongoose, { Document, Schema } from 'mongoose';
import { ResourceType, ResourceStatus } from '../types/enums';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export interface IResource extends Document {
  name: string;
  type: ResourceType;
  quantity: number;
  location: IPoint;
  status: ResourceStatus;
  assignedTo?: mongoose.Types.ObjectId;
  capacity?: number;
  description?: string;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const resourceSchema = new Schema<IResource>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(ResourceType),
      required: [true, 'Resource type is required'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
        required: true,
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    status: {
      type: String,
      enum: Object.values(ResourceStatus),
      default: ResourceStatus.AVAILABLE,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    capacity: {
      type: Number,
      min: 0,
    },
    description: {
      type: String,
      trim: true,
    },
    lastMaintenance: {
      type: Date,
    },
    nextMaintenance: {
      type: Date,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Create a 2dsphere index on the location field for geospatial queries
resourceSchema.index({ location: '2dsphere' });

const Resource = mongoose.model<IResource>('Resource', resourceSchema);

export default Resource;