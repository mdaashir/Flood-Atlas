import React, { ReactNode } from 'react';
import {
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

interface AlertProps {
  title?: string;
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  onClose?: () => void;
  className?: string;
}

export default function Alert({
  title,
  children,
  variant = 'info',
  onClose,
  className = '',
}: AlertProps) {
  const variantClasses = {
    info: {
      container: 'bg-blue-50 dark:bg-blue-900/30 border-blue-400 dark:border-blue-800',
      icon: 'text-blue-400 dark:text-blue-500',
      title: 'text-blue-800 dark:text-blue-400',
      content: 'text-blue-700 dark:text-blue-300',
      component: <InformationCircleIcon className="h-5 w-5" />,
    },
    success: {
      container: 'bg-green-50 dark:bg-green-900/30 border-green-400 dark:border-green-800',
      icon: 'text-green-400 dark:text-green-500',
      title: 'text-green-800 dark:text-green-400',
      content: 'text-green-700 dark:text-green-300',
      component: <CheckCircleIcon className="h-5 w-5" />,
    },
    warning: {
      container: 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-400 dark:border-yellow-800',
      icon: 'text-yellow-400 dark:text-yellow-500',
      title: 'text-yellow-800 dark:text-yellow-400',
      content: 'text-yellow-700 dark:text-yellow-300',
      component: <ExclamationTriangleIcon className="h-5 w-5" />,
    },
    error: {
      container: 'bg-red-50 dark:bg-red-900/30 border-red-400 dark:border-red-800',
      icon: 'text-red-400 dark:text-red-500',
      title: 'text-red-800 dark:text-red-400',
      content: 'text-red-700 dark:text-red-300',
      component: <XCircleIcon className="h-5 w-5" />,
    },
  };

  return (
    <div className={`rounded-md border-l-4 p-4 ${variantClasses[variant].container} ${className}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <div className={variantClasses[variant].icon}>{variantClasses[variant].component}</div>
        </div>
        <div className="ml-3 flex-1">
          {title && <h3 className={`text-sm font-medium ${variantClasses[variant].title}`}>{title}</h3>}
          <div className={`text-sm ${title ? 'mt-2' : ''} ${variantClasses[variant].content}`}>
            {children}
          </div>
        </div>
        {onClose && (
          <div className="pl-3">
            <button
              type="button"
              className={`inline-flex rounded-md ${variantClasses[variant].content} hover:opacity-75 focus:outline-none`}
              onClick={onClose}
            >
              <span className="sr-only">Dismiss</span>
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 