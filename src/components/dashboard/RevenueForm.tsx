'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import type { MonthlyRevenue } from '@/lib/types';
import { format } from 'date-fns';

const formSchema = z.object({
  d2cRevenue: z.coerce.number().min(0, 'Revenue must be a positive number.'),
});

interface RevenueFormProps {
  onAddRevenue: (data: Pick<MonthlyRevenue, 'd2cRevenue'>) => void;
}

export default function RevenueForm({ onAddRevenue }: RevenueFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      d2cRevenue: 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onAddRevenue(values);
    form.reset();
  }

  const currentMonth = format(new Date(), 'MMMM yyyy');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="d2cRevenue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>D2C Revenue for {currentMonth}</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                  <Input type="number" placeholder="50000" className="pl-7" {...field} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Add Revenue</Button>
      </form>
    </Form>
  );
}
