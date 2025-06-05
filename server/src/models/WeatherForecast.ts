import mongoose, { Document, Schema } from 'mongoose';

// Interface for GeoJSON Point
interface IPoint {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export interface IWeatherForecast extends Document {
  location: IPoint;
  timestamp: Date;
  temperature: number;
  precipitation: number;
  windSpeed: number;
  windDirection: number;
  humidity: number;
  pressure: number;
  source: string;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
}

const weatherForecastSchema = new Schema<IWeatherForecast>(
  {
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
    timestamp: {
      type: Date,
      required: true,
    },
    temperature: {
      type: Number,
      required: true,
    },
    precipitation: {
      type: Number,
      required: true,
      min: 0,
    },
    windSpeed: {
      type: Number,
      required: true,
      min: 0,
    },
    windDirection: {
      type: Number,
      required: true,
      min: 0,
      max: 360,
    },
    humidity: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    pressure: {
      type: Number,
      required: true,
      min: 0,
    },
    source: {
      type: String,
      required: true,
      trim: true,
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
weatherForecastSchema.index({ location: '2dsphere' });

// Create a compound index on timestamp and location for efficient querying
weatherForecastSchema.index({ timestamp: 1, 'location.coordinates': 1 });

const WeatherForecast = mongoose.model<IWeatherForecast>('WeatherForecast', weatherForecastSchema);

export default WeatherForecast; 