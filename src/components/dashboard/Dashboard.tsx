'use client';

import React, { useState, useMemo, useTransition } from 'react';
import type { RevenueData, MonthlyRevenue, RevenueForecast } from '@/lib/types';
import { initialRevenueData } from '@/lib/data';
import { addMonths, format } from 'date-fns';
import { generateRevenueForecast } from '@/ai/flows/generate-revenue-forecast';
import { useToast } from '@/hooks/use-toast';

import Header from '@/components/dashboard/Header';
import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import ControlPanel from '@/components/dashboard/ControlPanel';
import MetricsTable from '@/components/dashboard/MetricsTable';

import { DollarSign, TrendingUp, CalendarDays, Zap } from 'lucide-react';

export default function Dashboard() {
  const [revenueData, setRevenueData] = useState<RevenueData>(initialRevenueData);
  const [visibleFields, setVisibleFields] = useState<string[]>(['d2cRevenue', 'previousYearRevenue']);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAddRevenue = (newRevenue: Pick<MonthlyRevenue, 'd2cRevenue'>) => {
    setRevenueData(prevData => {
      const lastMonth = prevData[prevData.length - 1].month;
      const nextMonthDate = addMonths(new Date(lastMonth), 1);
      
      const newEntry: MonthlyRevenue = {
        month: format(nextMonthDate, 'MMM yyyy'),
        d2cRevenue: newRevenue.d2cRevenue,
        previousYearRevenue: prevData.find(d => d.month === format(addMonths(nextMonthDate, -12), 'MMM yyyy'))?.d2cRevenue || 0,
      };

      const updatedData = [...prevData, newEntry].slice(-24); // Keep last 24 months
      return updatedData;
    });
    toast({
      title: "Success",
      description: "New revenue data has been added.",
    });
  };
  
  const handleToggleField = (field: string) => {
    setVisibleFields(prev =>
      prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
    );
  };

  const handleGenerateForecast = () => {
    startTransition(async () => {
      toast({ title: "Generating Forecast", description: "AI is analyzing the data..." });
      try {
        const rolling12MonthTotal = revenueData.slice(-12).reduce((acc, cur) => acc + cur.d2cRevenue, 0);
        const forecastInput = {
          monthlyRevenueData: revenueData.map(d => ({...d, month: format(new Date(d.month), 'yyyy-MM')})),
          rolling12MonthTotal,
        };
        const result = await generateRevenueForecast(forecastInput);
        
        const forecastData: RevenueForecast[] = result.forecast.map(f => ({
            month: format(new Date(f.month), 'MMM yyyy'),
            predictedRevenue: f.predictedRevenue,
        }));

        setRevenueData(prev => {
            const combined = [...prev];
            forecastData.forEach(forecastItem => {
                const existingIndex = combined.findIndex(d => d.month === forecastItem.month);
                if (existingIndex !== -1) {
                    (combined[existingIndex] as any).predictedRevenue = forecastItem.predictedRevenue;
                } else {
                    combined.push({
                        month: forecastItem.month,
                        d2cRevenue: 0,
                        previousYearRevenue: 0,
                        ...forecastItem,
                    });
                }
            });
            return combined;
        });

        if (!visibleFields.includes('predictedRevenue')) {
            setVisibleFields(prev => [...prev, 'predictedRevenue']);
        }

        toast({
          title: "Forecast Generated",
          description: "Revenue forecast has been added to the chart.",
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to generate forecast.",
        });
        console.error(error);
      }
    });
  };

  const stats = useMemo(() => {
    const latestData = revenueData[revenueData.length - 1];
    const rolling12MonthTotal = revenueData.slice(-12).reduce((acc, cur) => acc + cur.d2cRevenue, 0);
    const prevYear12MonthTotal = revenueData.slice(-24, -12).reduce((acc, cur) => acc + cur.d2cRevenue, 0);
    const yoyGrowth = prevYear12MonthTotal > 0 ? ((rolling12MonthTotal - prevYear12MonthTotal) / prevYear12MonthTotal) * 100 : 0;

    return {
      rollingTotal: rolling12MonthTotal,
      latestD2C: latestData.d2cRevenue,
      yoyGrowth: yoyGrowth,
    };
  }, [revenueData]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="grid gap-6 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          <div className="lg:col-span-2 xl:col-span-3 space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <StatCard title="Rolling 12-Month Total" value={stats.rollingTotal} icon={DollarSign} isCurrency />
              <StatCard title="Latest Month D2C Revenue" value={stats.latestD2C} icon={CalendarDays} isCurrency />
              <StatCard title="12M D2C Y/Y Growth" value={stats.yoyGrowth} icon={TrendingUp} isPercentage />
            </div>
            <MetricsTable />
            <RevenueChart data={revenueData} visibleFields={visibleFields} />
          </div>
          <div className="lg:col-span-1 xl:col-span-1">
            <ControlPanel
              onAddRevenue={handleAddRevenue}
              visibleFields={visibleFields}
              onToggleField={handleToggleField}
              allData={revenueData}
              onGenerateForecast={handleGenerateForecast}
              isGeneratingForecast={isPending}
              revenueData={revenueData}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
