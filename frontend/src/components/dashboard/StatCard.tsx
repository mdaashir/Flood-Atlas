'use client';

import React from 'react';
import {
  ChartBarIcon,
  UserGroupIcon,
  UsersIcon,
  TruckIcon,
  BellAlertIcon
} from '@heroicons/react/24/outline';

interface StatCardProps {
  title: string;
  /** `null` means the value is unavailable because the request failed. */
  value: number | null;
  change?: number;
  type: 'activeAlerts' | 'affectedPopulation' | 'evacuees' | 'deployedResources';
  isLoading?: boolean;
}

export default function StatCard({ title, value, change, type, isLoading = false }: StatCardProps) {
  // Determine icon based on stat type
  const getIcon = () => {
    switch (type) {
      case 'activeAlerts':
        return <BellAlertIcon className="h-6 w-6 text-red-600" />;
      case 'affectedPopulation':
        return <UserGroupIcon className="h-6 w-6 text-blue-600" />;
      case 'evacuees':
        return <UsersIcon className="h-6 w-6 text-amber-600" />;
      case 'deployedResources':
        return <TruckIcon className="h-6 w-6 text-green-600" />;
      default:
        return <ChartBarIcon className="h-6 w-6 text-gray-600" />;
    }
  };

  // Format large numbers with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-5 animate-pulse">
        <div className="flex items-center">
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-8 w-8"></div>
          <div className="ml-4 bg-gray-200 dark:bg-gray-700 h-4 w-24 rounded"></div>
        </div>
        <div className="mt-4 bg-gray-200 dark:bg-gray-700 h-8 w-16 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-5">
      <div className="flex items-center">
        <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
          {getIcon()}
        </div>
        <h3 className="ml-4 text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
      </div>
      <div className="mt-2 flex items-baseline">
        {value === null ? (
          <p className="text-2xl font-semibold text-gray-500 dark:text-gray-400">Unavailable</p>
        ) : (
          <>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">
              {formatNumber(value)}
            </p>
            {change !== undefined && (
              <p className={`ml-2 text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {change >= 0 ? '+' : ''}{change}%
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}