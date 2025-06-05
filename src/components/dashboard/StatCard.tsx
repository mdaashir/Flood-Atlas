import React, { ReactNode } from 'react';
import Card from '../ui/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  change?: {
    value: string | number;
    isPositive: boolean;
  };
  className?: string;
  isLoading?: boolean;
}

export default function StatCard({
  title,
  value,
  icon,
  change,
  className = '',
  isLoading = false,
}: StatCardProps) {
  return (
    <Card className={`${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{title}</p>
          {isLoading ? (
            <div className="mt-1 h-8 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
          ) : (
            <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
          )}
        </div>
        {icon && <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 dark:bg-blue-600 text-white">{icon}</div>}
      </div>
      {change && !isLoading && (
        <div className="mt-4">
          <div className="flex items-center">
            <span
              className={`text-sm font-medium ${
                change.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {change.isPositive ? '↑' : '↓'} {change.value}
            </span>
            <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">from previous period</span>
          </div>
        </div>
      )}
    </Card>
  );
}