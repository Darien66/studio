export type MonthlyRevenue = {
  month: string;
  d2cRevenue: number;
  previousYearRevenue: number;
};

export type RevenueData = MonthlyRevenue[];

export type RevenueForecast = {
  month: string;
  predictedRevenue: number;
};
