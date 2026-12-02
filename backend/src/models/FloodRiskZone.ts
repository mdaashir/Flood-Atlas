import mongoose, { Document, Schema } from 'mongoose';
import { RiskLevel } from '../types/enums';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

// Interface for GeoJSON Polygon
interface IPolygon {
  type: 'Polygon';
  coordinates: number[][][]; // Array of linear rings (first is outer, rest are holes)
}

// Interface for GeoJSON MultiPolygon
interface IMultiPolygon {
  type: 'MultiPolygon';
  coordinates: number[][][][]; // Array of polygons
}

export interface IFloodRiskZone extends Document {
  name: string;
  level: RiskLevel;
  geometry: IPolygon | IMultiPolygon;
  affectedPopulation?: number;
  criticalInfrastructure?: mongoose.Types.ObjectId[];
  description?: string;
  startDate?: Date;
  endDate?: Date;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const floodRiskZoneSchema = new Schema<IFloodRiskZone>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    level: {
      type: String,
      enum: Object.values(RiskLevel),
      required: [true, 'Risk level is required'],
    },
    geometry: {
      type: {
        type: String,
        enum: ['Polygon', 'MultiPolygon'],
        required: true,
      },
      coordinates: {
        type: Schema.Types.Mixed,
        required: true,
      },
    },
    affectedPopulation: {
      type: Number,
      min: 0,
    },
    criticalInfrastructure: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Infrastructure',
      },
    ],
    description: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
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

// Create a 2dsphere index on the geometry field for geospatial queries
floodRiskZoneSchema.index({ geometry: '2dsphere' });

const FloodRiskZone = mongoose.model<IFloodRiskZone>('FloodRiskZone', floodRiskZoneSchema);

export default FloodRiskZone; 