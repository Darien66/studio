'use client';

import React from 'react';

import Header from '@/components/dashboard/Header';
import MetricsTable from '@/components/dashboard/MetricsTable';

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <MetricsTable />
      </main>
    </div>
  );
}
