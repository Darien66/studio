'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatCurrency, formatNumber } from '@/lib/utils';

type Metric = {
  name: string;
  yesterday: number;
  last7Days: number;
  lastMonth: number;
  ytd: number;
  format: 'currency' | 'number' | 'percent' | 'decimal';
};

const metricsData: Metric[] = [
  {
    name: 'Net Sales',
    yesterday: 52000,
    last7Days: 204000,
    lastMonth: 50000,
    ytd: 150000,
    format: 'currency',
  },
  {
    name: 'AOV',
    yesterday: 107,
    last7Days: 104,
    lastMonth: 108,
    ytd: 110,
    format: 'currency',
  },
  {
    name: 'Spend',
    yesterday: 27368,
    last7Days: 97143,
    lastMonth: 29412,
    ytd: 75000,
    format: 'currency',
  },
  {
    name: 'ROAS',
    yesterday: 1.9,
    last7Days: 2.1,
    lastMonth: 1.7,
    ytd: 2,
    format: 'decimal',
  },
  {
    name: 'Repeat',
    yesterday: 0.75,
    last7Days: 0.62,
    lastMonth: 0.7,
    ytd: 0.72,
    format: 'percent',
  },
];

const formatValue = (value: number, format: Metric['format']) => {
  switch (format) {
    case 'currency':
      return formatCurrency(value);
    case 'percent':
      return `${(value * 100).toFixed(0)}%`;
    case 'decimal':
      return value.toFixed(1);
    case 'number':
    default:
      return formatNumber(value);
  }
};

export default function MetricsTable() {
  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Performance Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold text-foreground">Metric</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Yesterday</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Last 7 Days</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Last Month</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Year to Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {metricsData.map(metric => (
              <TableRow key={metric.name}>
                <TableCell className="font-medium">{metric.name}</TableCell>
                <TableCell className="text-right">
                  {formatValue(metric.yesterday, metric.format)}
                </TableCell>
                <TableCell className="text-right">
                  {formatValue(metric.last7Days, metric.format)}
                </TableCell>
                <TableCell className="text-right">
                  {formatValue(metric.lastMonth, metric.format)}
                </TableCell>
                <TableCell className="text-right">
                  {formatValue(metric.ytd, metric.format)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
