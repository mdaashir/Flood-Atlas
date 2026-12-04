import mongoose, { Document, Schema } from 'mongoose';
import { AlertSeverity } from '../types/enums';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export interface IAlert extends Document {
  title: string;
  message: string;
  severity: AlertSeverity;
  location?: IPoint;
  affectedAreas?: string[];
  isRead: boolean;
  acknowledged: boolean;
  readBy?: mongoose.Types.ObjectId[];
  expiresAt?: Date;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const alertSchema = new Schema<IAlert>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
    },
    severity: {
      type: String,
      enum: Object.values(AlertSeverity),
      required: [true, 'Severity is required'],
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
      },
    },
    affectedAreas: [
      {
        type: String,
        trim: true,
      },
    ],
    isRead: {
      type: Boolean,
      default: false,
    },
    acknowledged: {
      type: Boolean,
      default: false,
    },
    readBy: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    expiresAt: {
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
alertSchema.index({ location: '2dsphere' });

// Create a TTL index on expiresAt field to automatically delete expired alerts
alertSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Alert = mongoose.model<IAlert>('Alert', alertSchema);

export default Alert; 