'use client';

import React, { useState, useEffect } from 'react';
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
import { Sparklines, SparklinesLine } from 'react-sparklines';

type SpendData = {
  channel: string;
  tofSandbox: number;
  tofProduction: number;
  mof: number;
  bof: number;
  sparklineData: number[];
  roas: {
    tofSandbox: number;
    tofProduction: number;
    mof: number;
    bof: number;
    total: number;
  };
};

const initialSpendData: Omit<SpendData, 'sparklineData' | 'roas'>[] = [
  { channel: 'Meta', tofSandbox: 1000, tofProduction: 5000, mof: 2000, bof: 1500 },
  { channel: 'Google', tofSandbox: 1200, tofProduction: 6000, mof: 2500, bof: 1800 },
  { channel: 'TikTok', tofSandbox: 800, tofProduction: 4000, mof: 1500, bof: 1200 },
  { channel: 'Other', tofSandbox: 500, tofProduction: 2000, mof: 1000, bof: 800 },
];

const generateSparklineData = () => Array.from({ length: 30 }, () => Math.random() * 1000);
const generateRoasData = () => ({
  tofSandbox: Math.random() * (2.5 - 1.5) + 1.5,
  tofProduction: Math.random() * (2.5 - 1.5) + 1.5,
  mof: Math.random() * (2.5 - 1.5) + 1.5,
  bof: Math.random() * (2.5 - 1.5) + 1.5,
  total: Math.random() * (2.5 - 1.5) + 1.5,
});

const calculateTotals = (data: SpendData[]) => {
  const columnTotals = {
    tofSandbox: data.reduce((acc, cur) => acc + cur.tofSandbox, 0),
    tofProduction: data.reduce((acc, cur) => acc + cur.tofProduction, 0),
    mof: data.reduce((acc, cur) => acc + cur.mof, 0),
    bof: data.reduce((acc, cur) => acc + cur.bof, 0),
  };
  const grandTotal = Object.values(columnTotals).reduce((acc, cur) => acc + cur, 0);

  const roasTotals = {
    tofSandbox: data.reduce((acc, cur) => acc + cur.roas.tofSandbox, 0) / data.length,
    tofProduction: data.reduce((acc, cur) => acc + cur.roas.tofProduction, 0) / data.length,
    mof: data.reduce((acc, cur) => acc + cur.roas.mof, 0) / data.length,
    bof: data.reduce((acc, cur) => acc + cur.roas.bof, 0) / data.length,
    grandTotal: data.reduce((acc, cur) => acc + cur.roas.total, 0) / data.length,
  }

  return { ...columnTotals, grandTotal, roasTotals };
};


const Sparkline = ({ data }: { data: number[] }) => (
  <div className="w-24 h-8 ml-4">
    <Sparklines data={data} width={100} height={32}>
      <SparklinesLine color="hsl(var(--primary))" />
    </Sparklines>
  </div>
);


export default function AdSpendTable() {
  const [spendData, setSpendData] = useState<SpendData[]>([]);

  useEffect(() => {
    setSpendData(
      initialSpendData.map(d => ({
        ...d,
        sparklineData: generateSparklineData(),
        roas: generateRoasData(),
      }))
    );
  }, []);

  if (!spendData.length) {
    return (
      <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle>Ad Spend</CardTitle>
        </CardHeader>
        <CardContent>
          <div>Loading...</div>
        </CardContent>
      </Card>
    );
  }
  
  const totals = calculateTotals(spendData);

  const dataWithTotals = spendData.map(row => {
    const total = row.tofSandbox + row.tofProduction + row.mof + row.bof;
    return { ...row, total };
  });

  const renderCellContent = (value: number, roas: number, columnTotal: number) => {
    const percentage = columnTotal > 0 ? (value / columnTotal) * 100 : 0;
    return (
      <div className="flex flex-col">
        <span className="font-medium">{formatCurrency(value)}</span>
        <div className="text-muted-foreground text-xs">
          <span>{roas.toFixed(1)}x</span>
          <span className="ml-2">{percentage.toFixed(0)}%</span>
        </div>
      </div>
    );
  };
  
  const renderFooterCellContent = (value: number, roas: number) => {
    return (
      <div className="flex flex-col">
        <span className="font-semibold">{formatCurrency(value)}</span>
        <div className="text-muted-foreground text-xs">
          <span>{roas.toFixed(1)}x</span>
          <span className="ml-2">100%</span>
        </div>
      </div>
    );
  };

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
              <TableHead className="font-semibold text-foreground">TOF Sandbox</TableHead>
              <TableHead className="font-semibold text-foreground">TOF Production</TableHead>
              <TableHead className="font-semibold text-foreground">MOF</TableHead>
              <TableHead className="font-semibold text-foreground">BOF</TableHead>
              <TableHead className="font-semibold text-foreground">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dataWithTotals.map(row => (
              <TableRow key={row.channel}>
                <TableCell className="font-medium">{row.channel}</TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {renderCellContent(row.tofSandbox, row.roas.tofSandbox, totals.tofSandbox)}
                    <Sparkline data={row.sparklineData} />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {renderCellContent(row.tofProduction, row.roas.tofProduction, totals.tofProduction)}
                    <Sparkline data={row.sparklineData} />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {renderCellContent(row.mof, row.roas.mof, totals.mof)}
                    <Sparkline data={row.sparklineData} />
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {renderCellContent(row.bof, row.roas.bof, totals.bof)}
                    <Sparkline data={row.sparklineData} />
                  </div>
                </TableCell>
                <TableCell className="font-bold">
                  <div className="flex items-center">
                    {renderCellContent(row.total, row.roas.total, totals.grandTotal)}
                    <Sparkline data={row.sparklineData} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="bg-muted/50 hover:bg-muted">
              <TableHead className="font-semibold text-foreground">Total</TableHead>
              <TableHead>
                {renderFooterCellContent(totals.tofSandbox, totals.roasTotals.tofSandbox)}
              </TableHead>
              <TableHead>
                {renderFooterCellContent(totals.tofProduction, totals.roasTotals.tofProduction)}
              </TableHead>
              <TableHead>
                {renderFooterCellContent(totals.mof, totals.roasTotals.mof)}
              </TableHead>
              <TableHead>
                {renderFooterCellContent(totals.bof, totals.roasTotals.bof)}
              </TableHead>
              <TableHead>
                {renderFooterCellContent(totals.grandTotal, totals.roasTotals.grandTotal)}
              </TableHead>
            </TableRow>
          </TableFooter>
        </Table>
      </CardContent>
    </Card>
  );
}
