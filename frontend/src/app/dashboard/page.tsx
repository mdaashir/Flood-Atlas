'use client';

import React from 'react';
import {
  useAlerts,
  useStatsSummary,
  useWeatherForecasts
} from '@/lib/hooks/useApi';
import StatsGrid from '@/components/dashboard/StatsGrid';
import AlertsList from '@/components/dashboard/AlertsList';
import WeatherForecast from '@/components/dashboard/WeatherForecast';

export default function DashboardPage() {
  const { data: stats, loading: statsLoading, error: statsError, refresh: refreshStats } = useStatsSummary();
  const { data: alerts, loading: alertsLoading, error: alertsError, refresh: refreshAlerts } = useAlerts();
  const {
    data: forecasts,
    loading: forecastsLoading,
    error: forecastsError,
    refresh: refreshForecasts
  } = useWeatherForecasts();

  const hasError = Boolean(statsError || alertsError || forecastsError);
  const unreadAlerts = alerts ? alerts.filter(alert => !alert.isRead).slice(0, 5) : [];

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      </div>
      {hasError && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
        >
          Some dashboard data could not be loaded. Check your connection or API configuration.
          <button
            onClick={() => {
              refreshStats();
              refreshAlerts();
              refreshForecasts();
            }}
            className="ml-4 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
          >
            Retry
          </button>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="py-4">
          {/* Stats Summary */}
          <div className="mb-8">
            <StatsGrid
              stats={stats}
              isLoading={statsLoading}
              isUnavailable={Boolean(statsError)}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weather Forecast */}
            <div className="lg:col-span-2">
              <WeatherForecast
                forecasts={forecasts ?? []}
                isLoading={forecastsLoading}
                isUnavailable={Boolean(forecastsError)}
              />
            </div>

            {/* Alerts */}
            <div>
              <AlertsList
                alerts={unreadAlerts}
                isLoading={alertsLoading}
                isUnavailable={Boolean(alertsError)}
              />
            </div>
          </div>

          {/* Additional dashboard widgets would go here */}
        </div>
      </div>
    </div>
  );
}
