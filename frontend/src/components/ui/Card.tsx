import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string | ReactNode;
  footer?: ReactNode;
  noPadding?: boolean;
}

export default function Card({ title, children, className = '', footer, noPadding = false }: CardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg ${className}`}>
      {title && (
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
          {typeof title === 'string' ? <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">{title}</h3> : title}
        </div>
      )}
      <div className={`${noPadding ? '' : 'px-4 py-5 sm:p-6'} text-gray-900 dark:text-gray-100`}>
        {children}
      </div>
      {footer && (
        <div className="px-4 py-4 sm:px-6 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600 text-gray-900 dark:text-gray-100">
          {footer}
        </div>
      )}
    </div>
  );
} 