'use client';

import React, { useEffect, useState } from 'react';
import { 
  useAlerts, 
  useStatsSummary, 
  useWeatherForecasts 
} from '@/lib/hooks/useApi';
import StatsGrid from '@/components/dashboard/StatsGrid';
import AlertsList from '@/components/dashboard/AlertsList';
import WeatherForecast from '@/components/dashboard/WeatherForecast';
import { Alert } from '@/types';

export default function DashboardPage() {
  const { data: stats, loading: statsLoading, error: statsError, refresh: refreshStats } = useStatsSummary();
  const { data: alerts, loading: alertsLoading, error: alertsError, refresh: refreshAlerts } = useAlerts();
  const { data: forecasts, loading: forecastsLoading } = useWeatherForecasts();
  const [unreadAlerts, setUnreadAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (alerts) {
      setUnreadAlerts(alerts.filter(alert => !alert.isRead).slice(0, 5));
    }
  }, [alerts]);

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      </div>
      {(statsError || alertsError) && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
        >
          Failed to load dashboard data. Check your connection or API configuration. Some data may be missing.
          <button
            onClick={() => {
              refreshStats();
              refreshAlerts();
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
              stats={{
                activeAlerts: stats?.activeAlerts || 0,
                affectedPopulation: stats?.affectedPopulation || 0,
                affectedBuildings: stats?.evacuees || 0,
                deployedResources: stats?.deployedResources || 0
              }} 
              isLoading={statsLoading} 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weather Forecast */}
            <div className="lg:col-span-2">
              {forecasts && (
                <WeatherForecast forecasts={forecasts} isLoading={forecastsLoading} />
              )}
            </div>

            {/* Alerts */}
            <div>
              <AlertsList
                alerts={unreadAlerts}
                isLoading={alertsLoading}
              />
            </div>
          </div>

          {/* Additional dashboard widgets would go here */}
        </div>
      </div>
    </div>
  );
} 