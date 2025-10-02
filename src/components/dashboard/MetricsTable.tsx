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
import { Sparklines, SparklinesLine } from 'react-sparklines';

type Metric = {
  name: string;
  yesterday: number;
  last7Days: number;
  lastMonth: number;
  ytd: number;
  format: 'currency' | 'number' | 'percent' | 'decimal';
  sparklineData: number[];
};

const generateSparklineData = () => Array.from({ length: 30 }, () => Math.random() * 100);

const metricsData: Metric[] = [
  {
    name: 'Net Sales',
    yesterday: 52000,
    last7Days: 204000,
    lastMonth: 50000,
    ytd: 150000,
    format: 'currency',
    sparklineData: generateSparklineData(),
  },
  {
    name: 'AOV',
    yesterday: 107,
    last7Days: 104,
    lastMonth: 108,
    ytd: 110,
    format: 'currency',
    sparklineData: generateSparklineData(),
  },
  {
    name: 'Spend',
    yesterday: 27368,
    last7Days: 97143,
    lastMonth: 29412,
    ytd: 75000,
    format: 'currency',
    sparklineData: generateSparklineData(),
  },
  {
    name: 'ROAS',
    yesterday: 1.9,
    last7Days: 2.1,
    lastMonth: 1.7,
    ytd: 2,
    format: 'decimal',
    sparklineData: generateSparklineData(),
  },
  {
    name: 'Repeat',
    yesterday: 0.75,
    last7Days: 0.62,
    lastMonth: 0.7,
    ytd: 0.72,
    format: 'percent',
    sparklineData: generateSparklineData(),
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

const Sparkline = ({ data }: { data: number[] }) => (
  <div className="w-24 h-8 ml-2">
    <Sparklines data={data} width={100} height={32}>
      <SparklinesLine color="hsl(var(--primary))" />
    </Sparklines>
  </div>
);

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
                <TableCell className="text-right flex items-center justify-end">
                  <span>{formatValue(metric.yesterday, metric.format)}</span>
                  <Sparkline data={metric.sparklineData} />
                </TableCell>
                <TableCell className="text-right flex items-center justify-end">
                  <span>{formatValue(metric.last7Days, metric.format)}</span>
                  <Sparkline data={metric.sparklineData} />
                </TableCell>
                <TableCell className="text-right flex items-center justify-end">
                  <span>{formatValue(metric.lastMonth, metric.format)}</span>
                  <Sparkline data={metric.sparklineData} />
                </TableCell>
                <TableCell className="text-right flex items-center justify-end">
                  <span>{formatValue(metric.ytd, metric.format)}</span>
                  <Sparkline data={metric.sparklineData} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
