'use client';

import { useEffect, useState, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import MainLayout from './MainLayout';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRoles?: string[];
}

export default function ProtectedRoute({ children, requiredRoles = [] }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      try {
        // Get user data from localStorage
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!userData || !token) {
          // If no user data or token, redirect to login
          router.push('/login');
          return;
        }

        const user = JSON.parse(userData);

        // If specific roles are required, check if user has one of them
        if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
          // User doesn't have required role, redirect to dashboard
          router.push('/dashboard');
          return;
        }

        // User is authorized
        setIsAuthorized(true);
      } catch (error) {
        // If there's an error, redirect to login
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router, pathname, requiredRoles]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <h1 className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300">Loading...</h1>
        </div>
      </div>
    );
  }

  // If authorized, render the children inside the layout
  return isAuthorized ? <MainLayout>{children}</MainLayout> : null;
} 