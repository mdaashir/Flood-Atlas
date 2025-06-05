'use client';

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
        type="activeAlerts"
        isLoading={isLoading}
      />
      <StatCard
        title="Affected Population"
        value={stats.affectedPopulation}
        type="affectedPopulation"
        isLoading={isLoading}
      />
      <StatCard
        title="Affected Buildings"
        value={stats.affectedBuildings}
        type="affectedBuildings"
        isLoading={isLoading}
      />
      <StatCard
        title="Deployed Resources"
        value={stats.deployedResources}
        type="deployedResources"
        isLoading={isLoading}
      />
    </div>
  );
} 