'use client';

import React from 'react';
import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function ReportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
