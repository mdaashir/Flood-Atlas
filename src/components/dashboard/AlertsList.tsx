import React from 'react';
import Link from 'next/link';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Alert } from '@/types';
import { formatDate } from '@/lib/utils/formatters';

interface AlertsListProps {
  alerts: Alert[];
  isLoading?: boolean;
}

export default function AlertsList({ alerts, isLoading = false }: AlertsListProps) {
  const getSeverityVariant = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'danger';
      case 'warning':
        return 'warning';
      case 'resolved':
        return 'success';
      default:
        return 'info';
    }
  };

  if (isLoading) {
    return (
      <Card title="Recent Alerts">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center">
              <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="ml-4 flex-1 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-right">
          <div className="w-24 h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse ml-auto"></div>
        </div>
      </Card>
    );
  }

  return (
    <Card title="Recent Alerts">
      {alerts.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No recent alerts.</p>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {alerts.slice(0, 5).map((alert) => (
            <div key={alert.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center">
                <Badge variant={getSeverityVariant(alert.severity)}>{alert.severity}</Badge>
                <p className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-100">{alert.title}</p>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{formatDate(alert.timestamp)}</span>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 text-right">
        <Link href="/alerts" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300">
          View all alerts
        </Link>
      </div>
    </Card>
  );
} 