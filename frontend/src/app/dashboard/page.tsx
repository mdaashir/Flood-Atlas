'use client';

import React, { useEffect, useState } from 'react';
import { 
  useAlerts, 
  useMarkAlertAsRead, 
  useStatsSummary, 
  useWeatherForecasts 
} from '@/lib/hooks/useApi';
import StatsGrid from '@/components/dashboard/StatsGrid';
import AlertsList from '@/components/dashboard/AlertsList';
import WeatherForecast from '@/components/dashboard/WeatherForecast';
import { Alert } from '@/types';

export default function DashboardPage() {
  const { data: stats, loading: statsLoading } = useStatsSummary();
  const { data: alerts, loading: alertsLoading, refresh: refreshAlerts } = useAlerts();
  const { data: forecasts, loading: forecastsLoading } = useWeatherForecasts();
  const { execute: markAlertAsRead } = useMarkAlertAsRead();
  const [unreadAlerts, setUnreadAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (alerts) {
      setUnreadAlerts(alerts.filter(alert => !alert.isRead).slice(0, 5));
    }
  }, [alerts]);

  const handleMarkAsRead = async (id: string) => {
    await markAlertAsRead(id);
    refreshAlerts();
  };

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      </div>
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