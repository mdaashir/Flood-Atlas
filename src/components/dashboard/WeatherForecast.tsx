import React from 'react';
import Card from '../ui/Card';
import { WeatherForecast as WeatherForecastType } from '@/types';
import { formatDate } from '@/lib/utils/formatters';
import {
  CloudIcon,
  ArrowUpIcon,
  ArrowDownIcon,
} from '@heroicons/react/24/outline';

interface WeatherForecastProps {
  forecasts: WeatherForecastType[];
  isLoading?: boolean;
}

export default function WeatherForecast({ forecasts, isLoading = false }: WeatherForecastProps) {
  // Helper function to get weather icon based on precipitation and temperature
  const getWeatherIcon = (precipitation: number, temperature: number) => {
    if (precipitation > 70) {
      return (
        <div className="bg-blue-500 p-2 rounded-full">
          <CloudIcon className="h-6 w-6 text-white" />
        </div>
      );
    } else if (precipitation > 30) {
      return (
        <div className="bg-gray-300 p-2 rounded-full">
          <CloudIcon className="h-6 w-6 text-gray-700" />
        </div>
      );
    } else {
      return (
        <div className="bg-yellow-300 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-700" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        </div>
      );
    }
  };

  // Helper function to get precipitation description
  const getPrecipitationDescription = (precipitation: number) => {
    if (precipitation > 70) {
      return 'Heavy Rain';
    } else if (precipitation > 30) {
      return 'Light Rain';
    } else {
      return 'Clear';
    }
  };

  // Helper function to get wind direction as text
  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(degrees / 45) % 8];
  };

  if (isLoading) {
    return (
      <Card title="Weather Forecast">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="w-20 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
              <div className="w-16 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card title="Weather Forecast">
      <div className="space-y-4 divide-y divide-gray-200 dark:divide-gray-700">
        {forecasts.map((forecast, index) => (
          <div key={index} className={`flex items-center justify-between ${index > 0 ? 'pt-4' : ''}`}>
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {index === 0 ? 'Today' : new Date(forecast.timestamp).toLocaleDateString('en-US', { weekday: 'short' })}
            </span>
            <div className="flex items-center">
              {getWeatherIcon(forecast.precipitation, forecast.temperature)}
            </div>
            <div className="text-right">
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{forecast.temperature}°</span>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {forecast.precipitation}% <span className="text-blue-500 dark:text-blue-400">☂</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Data from Weather Service</span>
          <span>Updated {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </Card>
  );
} 