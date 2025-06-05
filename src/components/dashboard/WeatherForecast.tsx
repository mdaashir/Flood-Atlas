import React from 'react';
import { WeatherForecast as WeatherForecastType } from '@/types';
import { formatDate } from '@/lib/utils/formatters';
import Card from '../ui/Card';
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

  return (
    <Card title="Weather Forecast">
      {isLoading ? (
        <div className="animate-pulse space-y-4">
          <div className="flex justify-between">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200"></div>
                <div className="h-4 w-16 bg-gray-200 rounded mt-2"></div>
                <div className="h-4 w-12 bg-gray-200 rounded mt-2"></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {forecasts.slice(0, 5).map((forecast, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-3 border border-gray-200 rounded-lg"
            >
              <div className="text-sm font-medium text-gray-500">
                {index === 0
                  ? 'Now'
                  : new Date(forecast.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
              </div>
              <div className="my-2">
                {getWeatherIcon(forecast.precipitation, forecast.temperature)}
              </div>
              <div className="text-xl font-semibold">{forecast.temperature}°C</div>
              <div className="text-sm text-gray-500">
                {getPrecipitationDescription(forecast.precipitation)}
              </div>
              <div className="mt-2 text-xs text-gray-500">
                {forecast.precipitation}% precipitation
              </div>
              <div className="mt-1 flex items-center text-xs text-gray-500">
                <span>{forecast.windSpeed} km/h</span>
                <span className="mx-1">{getWindDirection(forecast.windDirection)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <CloudIcon className="h-4 w-4 mr-1" />
            <span>Humidity: {forecasts[0]?.humidity || '-'}%</span>
          </div>
          <div className="flex items-center">
            <ArrowDownIcon className="h-4 w-4 mr-1" />
            <span>Pressure: {forecasts[0]?.pressure || '-'} hPa</span>
          </div>
        </div>
      </div>
    </Card>
  );
} 