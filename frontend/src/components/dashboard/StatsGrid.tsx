'use client';

import React from 'react';
import StatCard from './StatCard';
import { StatsSummary } from '@/types';

interface StatsGridProps {
  stats: StatsSummary | null;
  isLoading?: boolean;
  /** The request failed; the values are unknown, not zero. */
  isUnavailable?: boolean;
}

export default function StatsGrid({ stats, isLoading = false, isUnavailable = false }: StatsGridProps) {
  if (!isLoading && !isUnavailable && stats === null) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400">
        No statistics recorded yet.
      </div>
    );
  }

  const value = (select: (s: StatsSummary) => number) =>
    !isUnavailable && stats ? select(stats) : null;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Active Alerts"
        value={value(s => s.activeAlerts)}
        type="activeAlerts"
        isLoading={isLoading}
      />
      <StatCard
        title="Affected Population"
        value={value(s => s.affectedPopulation)}
        type="affectedPopulation"
        isLoading={isLoading}
      />
      <StatCard
        title="Evacuees"
        value={value(s => s.evacuees)}
        type="evacuees"
        isLoading={isLoading}
      />
      <StatCard
        title="Deployed Resources"
        value={value(s => s.deployedResources)}
        type="deployedResources"
        isLoading={isLoading}
      />
    </div>
  );
}
