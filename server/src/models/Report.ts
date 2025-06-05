import mongoose, { Document, Schema } from 'mongoose';
import { ReportType, ReportStatus } from '../types/enums';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export interface IReport extends Document {
  title: string;
  description: string;
  reportType: ReportType;
  location: IPoint;
  status: ReportStatus;
  submittedBy: mongoose.Types.ObjectId;
  assignedTo?: mongoose.Types.ObjectId;
  attachments?: string[];
  comments?: {
    text: string;
    user: mongoose.Types.ObjectId;
    createdAt: Date;
  }[];
  updatedBy?: mongoose.Types.ObjectId;
}

const reportSchema = new Schema<IReport>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    reportType: {
      type: String,
      enum: Object.values(ReportType),
      required: [true, 'Report type is required'],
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
      enum: Object.values(ReportStatus),
      default: ReportStatus.SUBMITTED,
    },
    submittedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    attachments: [
      {
        type: String,
        trim: true,
      },
    ],
    comments: [
      {
        text: {
          type: String,
          required: true,
          trim: true,
        },
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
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
reportSchema.index({ location: '2dsphere' });

// Create indexes for common queries
reportSchema.index({ reportType: 1, status: 1 });
reportSchema.index({ submittedBy: 1 });
reportSchema.index({ assignedTo: 1 });

const Report = mongoose.model<IReport>('Report', reportSchema);

export default Report; 