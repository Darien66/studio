import type { RevenueData } from '@/lib/types';
import { subMonths, format } from 'date-fns';

const generateLast12MonthsData = (): RevenueData => {
  const data: RevenueData = [];
  const today = new Date();
  for (let i = 11; i >= 0; i--) {
    const date = subMonths(today, i);
    const d2cRevenue = Math.floor(Math.random() * (75000 - 40000 + 1)) + 40000;
    const previousYearRevenue = Math.floor(d2cRevenue * (Math.random() * (1.1 - 0.8) + 0.8));
    data.push({
      month: format(date, 'MMM yyyy'),
      d2cRevenue: d2cRevenue,
      previousYearRevenue: previousYearRevenue,
    });
  }
  return data;
};

export const initialRevenueData: RevenueData = generateLast12MonthsData();
