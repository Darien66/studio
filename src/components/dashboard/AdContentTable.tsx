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
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatNumber } from '@/lib/utils';

type AdContentData = {
  adName: string;
  adDelivery: 'active' | 'inactive';
  campaignName: string;
  adSetName: string;
  bid?: number;
  adSetBudget: string;
  directWebsitePurchases?: number;
  totalRevenue?: number;
  amountSpent: number;
  purchaseROAS?: number;
  cpm: number;
  costPerResult?: number;
  impressions: number;
  reach: number;
  clicks: number;
  orders: number;
  addsToCart: number;
  checkoutsInitiated: number;
};

const adContentData: AdContentData[] = [
    {
        adName: 'Duo Bundle - Static - Holding Bottles',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Premium Spirits Enthusiasts_A30-60_Geos',
        adSetBudget: 'Using campaign budget',
        directWebsitePurchases: 35.83,
        totalRevenue: 260.0,
        amountSpent: 15.83,
        purchaseROAS: 16.428244,
        cpm: 16.428244,
        impressions: 2181,
        addsToCart: 1,
        checkoutsInitiated: 1,
        reach: 2000,
        clicks: 150,
        orders: 5,
    },
    {
        adName: 'Duo Bundle - Static - Holding Bottles',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Affluent Holiday Gifters_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 0.99,
        cpm: 22.5,
        impressions: 44,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 40,
        clicks: 2,
        orders: 0,
    },
    {
        adName: 'Duo Bundle - Static - Holding Bottles',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Drinking Occasion Interests_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        directWebsitePurchases: 202.19,
        totalRevenue: 202.19,
        amountSpent: 31.25,
        purchaseROAS: 6.47008,
        cpm: 15.609391,
        costPerResult: 31.25,
        impressions: 2002,
        addsToCart: 2,
        checkoutsInitiated: 1,
        reach: 1800,
        clicks: 120,
        orders: 4,
    },
    {
        adName: 'Duo Bundle - Static - Holding Bottles',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Traffic_TC',
        adSetName: 'Whiskey Interests_Geos',
        bid: 50,
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 297.59,
        purchaseROAS: 0,
        cpm: 4.657704,
        costPerResult: 0.15029798,
        impressions: 63892,
        addsToCart: 1,
        checkoutsInitiated: 0,
        reach: 60000,
        clicks: 3000,
        orders: 0,
    },
    {
        adName: 'Duo Bundle - Static - Holding Bottles',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Emerging Spirits Explorers_A25-35_Geos',
        adSetBudget: 'Using campaign budget',
        directWebsitePurchases: 202.19,
        totalRevenue: 202.19,
        amountSpent: 365.66,
        purchaseROAS: 0.552945359,
        cpm: 0,
        impressions: 0,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 0,
        clicks: 0,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Lineup',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Drinking Occasion Interests_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 14.93,
        cpm: 15.882979,
        impressions: 940,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 900,
        clicks: 50,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Lineup',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Premium Spirits Enthusiasts_A30-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 0.34,
        cpm: 9.189189,
        impressions: 37,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 35,
        clicks: 1,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Lineup',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Affluent Holiday Gifters_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        impressions: 1,
        totalRevenue: 0,
        amountSpent: 0,
        cpm: 0,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 1,
        clicks: 0,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Lineup',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Traffic_TC',
        adSetName: 'Whiskey Interests_Geos',
        bid: 50,
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 35.81,
        cpm: 2.483356,
        costPerResult: 0.18458763,
        impressions: 14420,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 14000,
        clicks: 700,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Lineup',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Emerging Spirits Explorers_A25-35_Geos',
        adSetBudget: 'Using campaign budget',
        directWebsitePurchases: 0,
        totalRevenue: 0,
        amountSpent: 51.08,
        purchaseROAS: 0,
        cpm: 0,
        impressions: 0,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 0,
        clicks: 0,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Silver Tray',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Premium Spirits Enthusiasts_A30-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 0.19,
        cpm: 11.875,
        impressions: 16,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 15,
        clicks: 0,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Silver Tray',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Affluent Holiday Gifters_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 0,
        cpm: 0,
        impressions: 0,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 0,
        clicks: 0,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Silver Tray',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Drinking Occasion Interests_A25-60_Geos',
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 11.55,
        cpm: 18.36248,
        impressions: 629,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 600,
        clicks: 30,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Silver Tray',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Traffic_TC',
        adSetName: 'Whiskey Interests_Geos',
        bid: 50,
        adSetBudget: 'Using campaign budget',
        totalRevenue: 0,
        amountSpent: 8.14,
        cpm: 1.938095,
        costPerResult: 0.17319149,
        impressions: 4200,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 4000,
        clicks: 200,
        orders: 0,
    },
    {
        adName: 'General Brand - Static - Silver Tray',
        adDelivery: 'active',
        campaignName: '2025_Q3_M&G_Prospect',
        adSetName: 'Emerging Spirits Explorers_A25-35_Geos',
        adSetBudget: 'Using campaign budget',
        directWebsitePurchases: 0,
        totalRevenue: 0,
        amountSpent: 19.88,
        purchaseROAS: 0,
        cpm: 0,
        impressions: 0,
        addsToCart: 0,
        checkoutsInitiated: 0,
        reach: 0,
        clicks: 0,
        orders: 0,
    },
];

export default function AdContentTable() {
  return (
    <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Ad Content</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ad name</TableHead>
              <TableHead>Ad delivery</TableHead>
              <TableHead>Campaign name</TableHead>
              <TableHead>Ad set name</TableHead>
              <TableHead>Bid</TableHead>
              <TableHead>Ad set budget</TableHead>
              <TableHead className="text-right">Total Revenue</TableHead>
              <TableHead className="text-right">Amount spent (USD)</TableHead>
              <TableHead className="text-right">Purchase ROAS</TableHead>
              <TableHead className="text-right">CPM</TableHead>
              <TableHead className="text-right">Impressions/Reach/Clicks</TableHead>
              <TableHead className="text-right">Orders/Add to Cart/Checkouts</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adContentData.map((ad, index) => (
              <TableRow key={index}>
                <TableCell>{ad.adName}</TableCell>
                <TableCell>
                  <Badge variant={ad.adDelivery === 'active' ? 'default' : 'secondary'}>
                    {ad.adDelivery}
                  </Badge>
                </TableCell>
                <TableCell>{ad.campaignName}</TableCell>
                <TableCell>{ad.adSetName}</TableCell>
                <TableCell>{ad.bid ? ad.bid : '-'}</TableCell>
                <TableCell>{ad.adSetBudget}</TableCell>
                <TableCell className="text-right">{ad.totalRevenue ? formatCurrency(ad.totalRevenue) : '-'}</TableCell>
                <TableCell className="text-right">{formatCurrency(ad.amountSpent)}</TableCell>
                <TableCell className="text-right">{ad.purchaseROAS ? ad.purchaseROAS.toFixed(2) + 'x' : '-'}</TableCell>
                <TableCell className="text-right">{formatCurrency(ad.cpm)}</TableCell>
                <TableCell className="text-right">
                    {formatNumber(ad.impressions)} / {formatNumber(ad.reach)} / {formatNumber(ad.clicks)}
                </TableCell>
                <TableCell className="text-right">
                    {formatNumber(ad.orders)} / {formatNumber(ad.addsToCart)} / {formatNumber(ad.checkoutsInitiated)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
