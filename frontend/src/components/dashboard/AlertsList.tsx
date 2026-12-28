'use client';

import React from 'react';
import { Alert, AlertSeverity } from '@/types';
import { BellAlertIcon, BellIcon, ExclamationCircleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import Badge from '@/components/ui/Badge';

interface AlertsListProps {
  alerts: Alert[];
  isLoading?: boolean;
  /** The request failed; an empty list does not mean there are no alerts. */
  isUnavailable?: boolean;
}

export default function AlertsList({ alerts, isLoading = false, isUnavailable = false }: AlertsListProps) {
  const getAlertIcon = (severity: AlertSeverity) => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return <BellAlertIcon className="h-5 w-5 text-red-600" />;
      case AlertSeverity.DANGER:
        return <ExclamationCircleIcon className="h-5 w-5 text-red-500" />;
      case AlertSeverity.WARNING:
        return <ExclamationCircleIcon className="h-5 w-5 text-amber-500" />;
      case AlertSeverity.INFO:
        return <InformationCircleIcon className="h-5 w-5 text-blue-500" />;
      default:
        return <BellIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return <Badge variant="danger">Critical</Badge>;
      case AlertSeverity.DANGER:
        return <Badge variant="danger">Danger</Badge>;
      case AlertSeverity.WARNING:
        return <Badge variant="warning">Warning</Badge>;
      case AlertSeverity.INFO:
        return <Badge variant="info">Info</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getAlertClass = (severity: AlertSeverity) => {
    switch (severity) {
      case AlertSeverity.CRITICAL:
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case AlertSeverity.DANGER:
        return 'bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900';
      case AlertSeverity.WARNING:
        return 'bg-amber-50 dark:bg-amber-900/10 border-amber-100 dark:border-amber-900';
      case AlertSeverity.INFO:
        return 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900';
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Recent Alerts</h3>
        </div>
        <div className="p-4 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse flex items-start space-x-3 p-3 rounded-md bg-gray-100 dark:bg-gray-700">
              <div className="rounded-full bg-gray-300 dark:bg-gray-600 h-5 w-5"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">Recent Alerts</h3>
      </div>
      <div className="p-4">
        {isUnavailable ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">
            Alerts unavailable — could not load from the API.
          </p>
        ) : alerts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-4">No alerts at this time</p>
        ) : (
          <ul className="space-y-3">
            {alerts.map((alert) => (
              <li 
                key={alert.id} 
                className={`${getAlertClass(alert.severity)} border p-3 rounded-md`}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.severity)}
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{alert.title}</p>
                      <div className="flex-shrink-0 flex">
                        {getSeverityBadge(alert.severity)}
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTime(alert.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      {alert.message}
                    </p>
                    {alert.affectedAreas && (
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Areas: {alert.affectedAreas.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
} 