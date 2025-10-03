'use client';

import React from 'react';

import Header from '@/components/dashboard/Header';
import MetricsTable from '@/components/dashboard/MetricsTable';
import AdSpendTable from './AdSpendTable';
import AdContentTable from './AdContentTable';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-8">
        <MetricsTable />
        <AdSpendTable />
        <div>
          <AdContentTable />
          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline">7 day</Button>
            <Button variant="outline">30 day</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
