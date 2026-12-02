'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';

export default function AlertsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
} 