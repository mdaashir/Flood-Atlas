import mongoose, { Document, Schema } from 'mongoose';
import { InfrastructureType, InfrastructureStatus } from '../types/enums';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export interface IInfrastructure extends Document {
  name: string;
  type: InfrastructureType;
  location: IPoint;
  status: InfrastructureStatus;
  capacity?: number;
  contact?: string;
  address?: string;
  description?: string;
  floodRiskZone?: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const infrastructureSchema = new Schema<IInfrastructure>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(InfrastructureType),
      required: [true, 'Infrastructure type is required'],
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
      enum: Object.values(InfrastructureStatus),
      default: InfrastructureStatus.OPERATIONAL,
    },
    capacity: {
      type: Number,
      min: 0,
    },
    contact: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    floodRiskZone: {
      type: Schema.Types.ObjectId,
      ref: 'FloodRiskZone',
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
infrastructureSchema.index({ location: '2dsphere' });

const Infrastructure = mongoose.model<IInfrastructure>('Infrastructure', infrastructureSchema);

export default Infrastructure; 