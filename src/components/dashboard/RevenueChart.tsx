'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { formatCurrency } from '@/lib/utils';
import type { RevenueData } from '@/lib/types';
import { LineChart, CartesianGrid, XAxis, YAxis, Line, Legend } from 'recharts';

interface RevenueChartProps {
  data: (RevenueData[0] & { predictedRevenue?: number })[];
  visibleFields: string[];
}

const fieldConfig: Record<string, { label: string; color: string; dashed?: boolean }> = {
  d2cRevenue: { label: 'D2C Revenue', color: 'hsl(var(--chart-1))' },
  previousYearRevenue: { label: 'Previous Year Revenue', color: 'hsl(var(--chart-2))' },
  predictedRevenue: { label: 'Forecast', color: 'hsl(var(--primary))', dashed: true },
};

export default function RevenueChart({ data, visibleFields }: RevenueChartProps) {
  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Monthly Revenue Overview</CardTitle>
        <CardDescription>Direct-to-consumer and previous year revenue comparison.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[250px] sm:h-[350px] w-full">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
            <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis
              tickFormatter={(value) => formatCurrency(value as number)}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip
              cursor={{ stroke: 'hsl(var(--border))', strokeWidth: 2, strokeDasharray: '3 3' }}
              content={<ChartTooltipContent 
                formatter={(value) => formatCurrency(value as number)}
                indicator="dot" 
              />}
            />
            <Legend />
            {visibleFields.map(field => {
                const config = fieldConfig[field];
                if (!config) return null;

                const lineData = data.filter(d => (d as any)[field] != null && (d as any)[field] !== 0);
                
                return (
                    <Line
                        key={field}
                        dataKey={field}
                        name={config.label}
                        type="monotone"
                        stroke={config.color}
                        strokeWidth={2}
                        dot={false}
                        strokeDasharray={config.dashed ? "5 5" : undefined}
                        data={lineData}
                    />
                );
            })}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
