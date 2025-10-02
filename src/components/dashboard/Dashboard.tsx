'use client';

import React from 'react';

import Header from '@/components/dashboard/Header';
import MetricsTable from '@/components/dashboard/MetricsTable';
import AdSpendTable from './AdSpendTable';
import AdContentTable from './AdContentTable';

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        <MetricsTable />
        <AdSpendTable />
        <AdContentTable />
      </main>
    </div>
  );
}
