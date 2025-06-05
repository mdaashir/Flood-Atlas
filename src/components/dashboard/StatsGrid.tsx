import React from 'react';
import StatCard from './StatCard';
import { 
  ExclamationTriangleIcon, 
  UserGroupIcon, 
  HomeIcon, 
  TruckIcon 
} from '@heroicons/react/24/outline';

interface StatsGridProps {
  stats: {
    activeAlerts: number;
    affectedPopulation: number;
    affectedBuildings: number;
    deployedResources: number;
  };
  isLoading?: boolean;
}

export default function StatsGrid({ stats, isLoading = false }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active Alerts"
        value={stats.activeAlerts}
        icon={<ExclamationTriangleIcon className="h-6 w-6" />}
        change={{ value: '12%', isPositive: false }}
        isLoading={isLoading}
      />
      <StatCard
        title="Affected People"
        value={stats.affectedPopulation}
        icon={<UserGroupIcon className="h-6 w-6" />}
        change={{ value: '8%', isPositive: false }}
        isLoading={isLoading}
      />
      <StatCard
        title="Affected Buildings"
        value={stats.affectedBuildings}
        icon={<HomeIcon className="h-6 w-6" />}
        change={{ value: '5%', isPositive: false }}
        isLoading={isLoading}
      />
      <StatCard
        title="Deployed Resources"
        value={stats.deployedResources}
        icon={<TruckIcon className="h-6 w-6" />}
        change={{ value: '22%', isPositive: true }}
        isLoading={isLoading}
      />
    </div>
  );
} 