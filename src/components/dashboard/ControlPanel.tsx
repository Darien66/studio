'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import RevenueForm from '@/components/dashboard/RevenueForm';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import { exportToCsv } from '@/lib/utils';
import type { RevenueData, MonthlyRevenue } from '@/lib/types';
import AiFeatures from '@/components/dashboard/AiFeatures';

interface ControlPanelProps {
  onAddRevenue: (data: Pick<MonthlyRevenue, 'd2cRevenue'>) => void;
  visibleFields: string[];
  onToggleField: (field: string) => void;
  allData: RevenueData;
  onGenerateForecast: () => void;
  isGeneratingForecast: boolean;
  revenueData: RevenueData;
}

const fieldLabels: Record<string, string> = {
  d2cRevenue: 'D2C Revenue',
  previousYearRevenue: 'Previous Year Revenue',
  predictedRevenue: 'AI Forecast',
};

export default function ControlPanel({
  onAddRevenue,
  visibleFields,
  onToggleField,
  allData,
  onGenerateForecast,
  isGeneratingForecast,
  revenueData
}: ControlPanelProps) {
  const handleExport = () => {
    exportToCsv('revenue_data.csv', allData);
  };
  
  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 sticky top-8">
      <CardHeader>
        <CardTitle>Controls & Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">New Revenue Entry</h3>
          <RevenueForm onAddRevenue={onAddRevenue} />
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-4">Chart Display Options</h3>
          <div className="space-y-3">
            {Object.keys(fieldLabels).map(field => (
              <div key={field} className="flex items-center space-x-2">
                <Checkbox
                  id={field}
                  checked={visibleFields.includes(field)}
                  onCheckedChange={() => onToggleField(field)}
                  disabled={field === 'predictedRevenue' && !allData.some(d => (d as any).predictedRevenue)}
                />
                <label
                  htmlFor={field}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {fieldLabels[field]}
                </label>
              </div>
            ))}
          </div>
        </div>

        <Separator />
        
        <AiFeatures 
            onGenerateForecast={onGenerateForecast} 
            isGeneratingForecast={isGeneratingForecast}
            revenueData={revenueData}
        />

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-4">Export Data</h3>
          <Button onClick={handleExport} className="w-full" variant="secondary">
            <Download className="mr-2 h-4 w-4" />
            Export as CSV
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
