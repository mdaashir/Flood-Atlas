import mongoose, { Document, Schema } from 'mongoose';

export interface IStats extends Document {
  affectedPopulation: number;
  evacuees: number;
  deployedResources: number;
  activeAlerts: number;
  rescueOperations: number;
  date: Date;
  region?: string;
  updatedBy: mongoose.Types.ObjectId;
}

const statsSchema = new Schema<IStats>(
  {
    affectedPopulation: {
      type: Number,
      required: true,
      min: 0,
    },
    evacuees: {
      type: Number,
      required: true,
      min: 0,
    },
    deployedResources: {
      type: Number,
      required: true,
      min: 0,
    },
    activeAlerts: {
      type: Number,
      required: true,
      min: 0,
    },
    rescueOperations: {
      type: Number,
      required: true,
      min: 0,
    },
    date: {
      type: Date,
      default: Date.now,
      required: true,
    },
    region: {
      type: String,
      trim: true,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create an index on date for efficient querying
statsSchema.index({ date: -1 });

// Create a compound index on date and region
statsSchema.index({ date: -1, region: 1 });

const Stats = mongoose.model<IStats>('Stats', statsSchema);

export default Stats; 