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
  TableFooter,
} from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';

type SpendData = {
  channel: string;
  tofSandbox: number;
  tofProduction: number;
  mof: number;
  bof: number;
};

const spendData: SpendData[] = [
  { channel: 'Meta', tofSandbox: 1000, tofProduction: 5000, mof: 2000, bof: 1500 },
  { channel: 'Google', tofSandbox: 1200, tofProduction: 6000, mof: 2500, bof: 1800 },
  { channel: 'TikTok', tofSandbox: 800, tofProduction: 4000, mof: 1500, bof: 1200 },
  { channel: 'Other', tofSandbox: 500, tofProduction: 2000, mof: 1000, bof: 800 },
];

const calculateTotals = (data: SpendData[]) => {
  const columnTotals = {
    tofSandbox: data.reduce((acc, cur) => acc + cur.tofSandbox, 0),
    tofProduction: data.reduce((acc, cur) => acc + cur.tofProduction, 0),
    mof: data.reduce((acc, cur) => acc + cur.mof, 0),
    bof: data.reduce((acc, cur) => acc + cur.bof, 0),
  };
  const grandTotal = Object.values(columnTotals).reduce((acc, cur) => acc + cur, 0);
  return { ...columnTotals, grandTotal };
};

export default function AdSpendTable() {
  const totals = calculateTotals(spendData);

  const dataWithTotals = spendData.map(row => {
    const total = row.tofSandbox + row.tofProduction + row.mof + row.bof;
    return { ...row, total };
  });

  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Ad Spend</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold text-foreground">Channel</TableHead>
              <TableHead className="text-right font-semibold text-foreground">TOF Sandbox</TableHead>
              <TableHead className="text-right font-semibold text-foreground">TOF Production</TableHead>
              <TableHead className="text-right font-semibold text-foreground">MOF</TableHead>
              <TableHead className="text-right font-semibold text-foreground">BOF</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dataWithTotals.map(row => (
              <TableRow key={row.channel}>
                <TableCell className="font-medium">{row.channel}</TableCell>
                <TableCell className="text-right">{formatCurrency(row.tofSandbox)}</TableCell>
                <TableCell className="text-right">{formatCurrency(row.tofProduction)}</TableCell>
                <TableCell className="text-right">{formatCurrency(row.mof)}</TableCell>
                <TableCell className="text-right">{formatCurrency(row.bof)}</TableCell>
                <TableCell className="text-right font-bold">{formatCurrency(row.total)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="bg-muted/50 hover:bg-muted">
              <TableHead className="font-semibold text-foreground">Total</TableHead>
              <TableHead className="text-right font-semibold text-foreground">{formatCurrency(totals.tofSandbox)}</TableHead>
              <TableHead className="text-right font-semibold text-foreground">{formatCurrency(totals.tofProduction)}</TableHead>
              <TableHead className="text-right font-semibold text-foreground">{formatCurrency(totals.mof)}</TableHead>
              <TableHead className="text-right font-semibold text-foreground">{formatCurrency(totals.bof)}</TableHead>
              <TableHead className="text-right font-semibold text-foreground">{formatCurrency(totals.grandTotal)}</TableHead>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}
