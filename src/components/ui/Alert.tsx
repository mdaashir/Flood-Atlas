import React, { ReactNode } from 'react';
import { 
  InformationCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon, 
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

type AlertVariant = 'info' | 'warning' | 'danger' | 'success';

interface AlertProps {
  title?: string;
  children: ReactNode;
  variant?: AlertVariant;
  className?: string;
  onDismiss?: () => void;
}

export default function Alert({ title, children, variant = 'info', className = '', onDismiss }: AlertProps) {
  const variantClasses = {
    info: 'bg-blue-50 border-blue-400 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-400 text-yellow-800',
    danger: 'bg-red-50 border-red-400 text-red-800',
    success: 'bg-green-50 border-green-400 text-green-800',
  };

  const iconClasses = {
    info: 'text-blue-400',
    warning: 'text-yellow-400',
    danger: 'text-red-400',
    success: 'text-green-400',
  };

  const Icon = {
    info: InformationCircleIcon,
    warning: ExclamationTriangleIcon,
    danger: XCircleIcon,
    success: CheckCircleIcon,
  }[variant];

  return (
    <div className={`border-l-4 p-4 ${variantClasses[variant]} ${className}`} role="alert">
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${iconClasses[variant]}`} aria-hidden="true" />
        </div>
        <div className="ml-3 flex-1">
          {title && <h3 className="text-sm font-medium">{title}</h3>}
          <div className="text-sm">{children}</div>
        </div>
        {onDismiss && (
          <div className="pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                type="button"
                onClick={onDismiss}
                className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${iconClasses[variant]}`}
              >
                <span className="sr-only">Dismiss</span>
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 