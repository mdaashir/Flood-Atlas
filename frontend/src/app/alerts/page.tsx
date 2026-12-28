'use client';

import React, { useState } from 'react';
import { useAlerts, useMarkAlertAsRead, useAcknowledgeAlert, useDeleteAlert } from '@/lib/hooks/useApi';
import { AlertSeverity } from '@/types';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { 
  ExclamationTriangleIcon, 
  BellAlertIcon, 
  InformationCircleIcon, 
  XCircleIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

export default function AlertsPage() {
  const {
    data: alerts,
    loading: alertsLoading,
    error: alertsError,
    refresh: refreshAlerts
  } = useAlerts();
  const { execute: markAlertAsRead } = useMarkAlertAsRead();
  const { execute: acknowledgeAlert } = useAcknowledgeAlert();
  const { execute: deleteAlert } = useDeleteAlert();
  const [filter, setFilter] = useState<AlertSeverity | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAlerts, setSelectedAlerts] = useState<Set<string>>(new Set());
  const [isSelecting, setIsSelecting] = useState(false);

  const handleMarkAsRead = async (id: string) => {
    await markAlertAsRead(id);
    refreshAlerts();
    setSelectedAlerts(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleAcknowledgeAlert = async (id: string) => {
    await acknowledgeAlert(id);
    refreshAlerts();
    setSelectedAlerts(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleDeleteAlert = async (id: string) => {
    await deleteAlert(id);
    refreshAlerts();
    setSelectedAlerts(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleMarkAllAsRead = async () => {
    if (!alerts) return;

    const unreadAlerts = alerts.filter(alert => !alert.isRead);
    for (const alert of unreadAlerts) {
      await markAlertAsRead(alert.id);
    }
    refreshAlerts();
    setSelectedAlerts(new Set());
  };

  const handleAcknowledgeAll = async () => {
    if (!alerts) return;

    const unacknowledgedAlerts = alerts.filter(alert => !alert.acknowledged);
    for (const alert of unacknowledgedAlerts) {
      await acknowledgeAlert(alert.id);
    }
    refreshAlerts();
    setSelectedAlerts(new Set());
  };

  const handleDeleteAll = async () => {
    if (!alerts) return;

    const toDelete = selectedAlerts.size > 0 ? [...selectedAlerts] : alerts.map(a => a.id);
    for (const id of toDelete) {
      await deleteAlert(id);
    }
    refreshAlerts();
    setSelectedAlerts(new Set());
  };

  const handleSelectAlert = (id: string, checked: boolean) => {
    setSelectedAlerts(prev => {
      const next = new Set(prev);
      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const getSeverityBadge = (severity: AlertSeverity) => {
    switch (severity) {
      case AlertSeverity.INFO:
        return <Badge variant="info">Info</Badge>;
      case AlertSeverity.WARNING:
        return <Badge variant="warning">Warning</Badge>;
      case AlertSeverity.DANGER:
        return <Badge variant="danger">Danger</Badge>;
      case AlertSeverity.CRITICAL:
        return <Badge variant="danger" className="bg-purple-100 text-purple-800">Critical</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getSeverityIcon = (severity: AlertSeverity) => {
    switch (severity) {
      case AlertSeverity.INFO:
        return <InformationCircleIcon className="h-5 w-5 text-blue-500" />;
      case AlertSeverity.WARNING:
        return <BellAlertIcon className="h-5 w-5 text-yellow-500" />;
      case AlertSeverity.DANGER:
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case AlertSeverity.CRITICAL:
        return <XCircleIcon className="h-5 w-5 text-purple-500" />;
      default:
        return <BellAlertIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getAlertAge = (timestamp: string) => {
    const now = Date.now();
    const alertTime = new Date(timestamp).getTime();
    const diffMs = now - alertTime;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const filteredAlerts = alerts
    ? alerts
        .filter(alert => filter === 'all' || alert.severity === filter)
        .filter(alert => 
          searchQuery === '' || 
          alert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          alert.message.toLowerCase().includes(searchQuery.toLowerCase())
        )
    : [];

  const unreadCount = alerts ? alerts.filter(alert => !alert.isRead).length : 0;
  const unacknowledgedCount = alerts ? alerts.filter(alert => !alert.acknowledged).length : 0;
  const selectedCount = selectedAlerts.size;
  const isUnavailable = Boolean(alertsError);

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Alerts</h1>
            <p className="mt-1 text-sm text-gray-500">
              {alertsError
                ? 'Unavailable — alerts could not be loaded'
                : alertsLoading
                  ? 'Loading alerts...'
                  : `${unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'} | ${unacknowledgedCount > 0 ? `${unacknowledgedCount} unacknowledged` : 'All acknowledged'}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isSelecting && (
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleDeleteAll}
                  variant="danger"
                  size="sm"
                  disabled={selectedCount === 0}
                >
                  Delete selected ({selectedCount})
                </Button>
                <Button
                  onClick={handleAcknowledgeAll}
                  variant="secondary"
                  size="sm"
                  disabled={selectedCount === 0 && unacknowledgedCount === 0}
                >
                  Acknowledge selected
                </Button>
                <Button
                  onClick={() => setIsSelecting(false)}
                  variant="secondary"
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            )}
            {!isSelecting && unreadCount > 0 && (
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={handleMarkAllAsRead}
                className="mr-2 bg-transparent border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300"
              >
                Mark all as read
              </Button>
            )}
            {!isSelecting && unacknowledgedCount > 0 && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleAcknowledgeAll}
                className="mr-2 border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300"
              >
                Acknowledge all
              </Button>
            )}
            {!isSelecting && (
              <Button
                onClick={() => setIsSelecting(true)}
                variant="secondary"
                size="sm"
                disabled={filteredAlerts.length === 0}
              >
                Select
              </Button>
            )}
            {!isUnavailable && (
              <Badge variant="danger" className="ml-2">
                {unreadCount} unread
              </Badge>
            )}
          </div>
        </div>
        {alertsError && (
          <div
            role="alert"
            className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
          >
            Failed to load alerts. Check your connection or API configuration.
            <button
              onClick={() => refreshAlerts()}
              className="ml-4 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              Retry
            </button>
          </div>
        )}
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="py-4">
          {/* Search and Filter */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search alerts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
              <select
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value as AlertSeverity | 'all')}
              >
                <option value="all">All Severities</option>
                <option value={AlertSeverity.INFO}>Info</option>
                <option value={AlertSeverity.WARNING}>Warning</option>
                <option value={AlertSeverity.DANGER}>Danger</option>
                <option value={AlertSeverity.CRITICAL}>Critical</option>
              </select>
            </div>
          </div>

          {/* Alerts List */}
          <Card>
            <div className="space-y-0">
              {alertsLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="animate-pulse flex space-x-4 p-4 border-b border-gray-200">
                    <div className="rounded-full bg-gray-200 h-10 w-10"></div>
                    <div className="flex-1 space-y-2 py-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="space-y-1">
                        <div className="h-3 bg-gray-200 rounded"></div>
                        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : alertsError ? (
                <div role="status" className="text-center py-10">
                  <BellAlertIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Alerts unavailable</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Could not load alerts from the API. This is not the same as there being no alerts.
                  </p>
                </div>
              ) : filteredAlerts.length === 0 ? (
                <div className="text-center py-10">
                  <BellAlertIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No alerts</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {searchQuery || filter !== 'all' 
                      ? 'No alerts match your current filters.' 
                      : 'There are no alerts at this time.'}
                  </p>
                </div>
              ) : (
                filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex items-start p-4 border-b border-gray-200 ${
                      !alert.isRead ? 'bg-blue-50' : ''
                    } ${alert.acknowledged ? 'bg-gray-50' : ''}`}
                  >
                    <div className="flex-shrink-0 pt-0.5">
                      {isSelecting ? (
                        <input
                          type="checkbox"
                          checked={selectedAlerts.has(alert.id)}
                          onChange={(e) => handleSelectAlert(alert.id, e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-blue-300"
                        />
                      ) : (
                        getSeverityIcon(alert.severity)
                      )}
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                          {alert.isRead && (
                            <span className="text-xs font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                              Read
                            </span>
                          )}
                          {alert.acknowledged && (
                            <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900 px-1.5 py-0.5 rounded">
                              Acknowledged
                            </span>
                          )}
                        </div>
                        <div className="flex-shrink-0 flex">
                          {getSeverityBadge(alert.severity)}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{alert.message}</p>
                      <div className="mt-2 text-xs text-gray-500 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <span className="text-gray-500">{getAlertAge(alert.timestamp)}</span>
                          </span>
                          {alert.location && (
                            <span className="text-gray-500">
                              ({alert.location.lat.toFixed(2)}, {alert.location.lng.toFixed(2)})
                            </span>
                          )}
                        </div>
                        <div className="flex gap-1">
                          {!alert.isRead && (
                            <button
                              onClick={() => handleMarkAsRead(alert.id)}
                              className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                              title="Mark as read"
                            >
                              Read
                            </button>
                          )}
                          {!alert.acknowledged && (
                            <button
                              onClick={() => handleAcknowledgeAlert(alert.id)}
                              className="text-indigo-600 hover:text-indigo-800 text-xs font-medium"
                              title="Acknowledge"
                            >
                              Acknowledge
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteAlert(alert.id)}
                            className="text-red-600 hover:text-red-800 text-xs font-medium"
                            title="Delete"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
