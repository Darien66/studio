import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  isCurrency?: boolean;
  isPercentage?: boolean;
}

export default function StatCard({ title, value, icon: Icon, isCurrency, isPercentage }: StatCardProps) {
  const formattedValue = isCurrency 
    ? formatCurrency(value) 
    : isPercentage 
    ? `${value.toFixed(1)}%` 
    : value.toLocaleString();

  const isPositive = value >= 0;

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-primary">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${isPercentage ? (isPositive ? 'text-green-600' : 'text-red-600') : 'text-foreground'}`}>
          {formattedValue}
        </div>
      </CardContent>
    </Card>
  );
}
