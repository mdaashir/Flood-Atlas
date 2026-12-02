'use client';

import React, { useContext } from 'react';
import { ThemeContext } from '@/lib/utils/ThemeContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  // Check if we're inside a ThemeProvider
  const context = useContext(ThemeContext);
  
  // If no context is available, don't render anything
  if (!context) {
    return null;
  }
  
  const { theme, toggleTheme } = context;

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-full transition-colors ${
        theme === 'dark'
          ? 'bg-gray-700 hover:bg-gray-600 text-yellow-300'
          : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
      } ${className}`}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'dark' ? (
        <SunIcon className="h-5 w-5" />
      ) : (
        <MoonIcon className="h-5 w-5" />
      )}
    </button>
  );
} 