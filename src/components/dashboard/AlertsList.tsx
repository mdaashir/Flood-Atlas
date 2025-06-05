import React from 'react';
import { Alert as AlertType, AlertSeverity } from '@/types';
import { formatDate } from '@/lib/utils/formatters';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import { 
  ExclamationTriangleIcon, 
  BellAlertIcon, 
  InformationCircleIcon, 
  XCircleIcon 
} from '@heroicons/react/24/outline';

interface AlertsListProps {
  alerts: AlertType[];
  isLoading?: boolean;
  onMarkAsRead?: (id: string) => void;
}

export default function AlertsList({ alerts, isLoading = false, onMarkAsRead }: AlertsListProps) {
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

  return (
    <Card title="Recent Alerts">
      <div className="space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse flex space-x-4">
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
        ) : alerts.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No alerts at this time</p>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start p-3 rounded-md ${
                !alert.isRead ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex-shrink-0">{getSeverityIcon(alert.severity)}</div>
              <div className="ml-3 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                  <div className="flex-shrink-0 flex">
                    {getSeverityBadge(alert.severity)}
                  </div>
                </div>
                <p className="mt-1 text-sm text-gray-600">{alert.message}</p>
                <div className="mt-2 text-xs text-gray-500 flex justify-between items-center">
                  <div>
                    <span>{formatDate(alert.timestamp)}</span>
                    {alert.affectedAreas && alert.affectedAreas.length > 0 && (
                      <span className="ml-2">
                        Areas: {alert.affectedAreas.join(', ')}
                      </span>
                    )}
                  </div>
                  {!alert.isRead && onMarkAsRead && (
                    <button
                      onClick={() => onMarkAsRead(alert.id)}
                      className="text-blue-600 hover:text-blue-800 text-xs font-medium"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {!isLoading && alerts.length > 0 && (
        <div className="mt-4 text-center">
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            View all alerts
          </button>
        </div>
      )}
    </Card>
  );
} 