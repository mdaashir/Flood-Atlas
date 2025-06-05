import React from 'react';
import { StatsSummary } from '@/types';
import { formatNumber } from '@/lib/utils/formatters';
import { 
  UserGroupIcon,
  HomeIcon,
  TruckIcon,
  BellAlertIcon,
  LifebuoyIcon
} from '@heroicons/react/24/outline';

interface StatsGridProps {
  stats: StatsSummary;
  isLoading?: boolean;
}

export default function StatsGrid({ stats, isLoading = false }: StatsGridProps) {
  const statItems = [
    {
      title: 'Affected Population',
      value: formatNumber(stats.affectedPopulation),
      icon: <UserGroupIcon className="h-6 w-6" />,
      change: { value: '12%', isPositive: false },
    },
    {
      title: 'Evacuees',
      value: formatNumber(stats.evacuees),
      icon: <HomeIcon className="h-6 w-6" />,
      change: { value: '8%', isPositive: false },
    },
    {
      title: 'Deployed Resources',
      value: formatNumber(stats.deployedResources),
      icon: <TruckIcon className="h-6 w-6" />,
      change: { value: '5%', isPositive: true },
    },
    {
      title: 'Active Alerts',
      value: formatNumber(stats.activeAlerts),
      icon: <BellAlertIcon className="h-6 w-6" />,
      change: { value: '3%', isPositive: false },
    },
    {
      title: 'Rescue Operations',
      value: formatNumber(stats.rescueOperations),
      icon: <LifebuoyIcon className="h-6 w-6" />,
      change: { value: '7%', isPositive: true },
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {statItems.map((item, index) => (
        <div
          key={index}
          className="bg-white overflow-hidden shadow rounded-lg"
        >
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3 text-white">
                {item.icon}
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {item.title}
                  </dt>
                  <dd>
                    {isLoading ? (
                      <div className="h-8 w-20 bg-gray-200 animate-pulse rounded mt-1"></div>
                    ) : (
                      <div className="text-lg font-medium text-gray-900">
                        {item.value}
                      </div>
                    )}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          {!isLoading && item.change && (
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <span
                  className={`font-medium ${
                    item.change.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {item.change.isPositive ? '↑' : '↓'} {item.change.value}
                </span>{' '}
                <span className="text-gray-500">from previous day</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
} 