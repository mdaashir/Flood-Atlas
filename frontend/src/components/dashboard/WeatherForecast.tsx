'use client';

import React from 'react';
import { WeatherForecast as WeatherForecastType } from '@/types';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface WeatherForecastProps {
  forecasts: WeatherForecastType[];
  isLoading?: boolean;
  /** The request failed; an empty list does not mean there is no forecast. */
  isUnavailable?: boolean;
}

export default function WeatherForecast({ forecasts, isLoading = false, isUnavailable = false }: WeatherForecastProps) {
  // Format time for display
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Format data for Chart.js
  const chartData = {
    labels: forecasts.map(forecast => formatTime(forecast.timestamp)),
    datasets: [
      {
        label: 'Precipitation (%)',
        data: forecasts.map(forecast => forecast.precipitation),
        borderColor: 'rgba(53, 162, 235, 1)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        yAxisID: 'y',
      },
      {
        label: 'Temperature (°C)',
        data: forecasts.map(forecast => forecast.temperature),
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        yAxisID: 'y1',
      }
    ],
  };

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    scales: {
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Precipitation (%)'
        },
        min: 0,
        max: 100,
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: {
          display: true,
          text: 'Temperature (°C)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  if (isUnavailable) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Weather Forecast</h3>
        </div>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Weather forecast unavailable — could not load from the API.
        </p>
      </div>
    );
  }

  if (!isLoading && forecasts.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Weather Forecast</h3>
        </div>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">No forecast data available.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Weather Forecast</h3>
        </div>
        <div className="h-64 w-full bg-gray-200 dark:bg-gray-700 animate-pulse mt-4 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Weather Forecast</h3>
      </div>
      <div className="mt-4 h-64">
        <Line options={chartOptions} data={chartData} />
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {forecasts.map((forecast, index) => (
          <div key={index} className="text-center p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">{formatTime(forecast.timestamp)}</p>
            <p className="font-medium text-gray-900 dark:text-white">{forecast.temperature}°C</p>
            <p className="text-sm text-blue-600 dark:text-blue-400">{forecast.precipitation}%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{forecast.windSpeed} km/h</p>
          </div>
        ))}
      </div>
    </div>
  );
} 