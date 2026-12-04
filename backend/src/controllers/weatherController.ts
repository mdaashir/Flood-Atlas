import { Request, Response } from 'express';
import WeatherForecast, { IWeatherForecast } from '../models/WeatherForecast';
import { logger } from '../utils/logger';
import { serializeWeatherForecast } from '../utils/serializers';

// @desc    Get all weather forecasts
// @route   GET /api/weather
// @access  Private
export const getWeatherForecasts = async (req: Request, res: Response) => {
  try {
    const forecasts = await WeatherForecast.find({}).sort({ timestamp: -1 }).populate('createdBy', 'name');
    res.json(forecasts.map(serializeWeatherForecast));
  } catch (error) {
    logger.error('Get weather forecasts error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Get latest weather forecast
// @route   GET /api/weather/latest
// @access  Private
export const getLatestWeatherForecast = async (req: Request, res: Response) => {
  try {
    const forecast = await WeatherForecast.findOne({}).sort({ timestamp: -1 }).populate('createdBy', 'name');
    if (forecast) {
      res.json(serializeWeatherForecast(forecast));
    } else {
      res.status(404).json({ message: 'No weather forecast found' });
    }
  } catch (error) {
    logger.error('Get latest weather forecast error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// @desc    Create a new weather forecast
// @route   POST /api/weather
// @access  Private/Command Center/Admin
export const createWeatherForecast = async (req: Request, res: Response) => {
  try {
    const { location, timestamp, temperature, precipitation, windSpeed, windDirection, humidity, pressure, source } = req.body;

    if (!location || !timestamp || temperature === undefined || source === undefined) {
      return res.status(400).json({ message: 'Location, timestamp, temperature, and source are required' });
    }

    const forecast = await WeatherForecast.create({
      location,
      timestamp,
      temperature,
      precipitation,
      windSpeed,
      windDirection,
      humidity,
      pressure,
      source,
      createdBy: req.user?._id,
    });

    if (forecast) {
      res.status(201).json(serializeWeatherForecast(forecast));
    } else {
      res.status(400).json({ message: 'Invalid weather forecast data' });
    }
  } catch (error) {
    logger.error('Create weather forecast error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
