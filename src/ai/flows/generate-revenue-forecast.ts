'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating revenue forecasts based on historical data.
 *
 * It includes the following:
 * - generateRevenueForecast: An async function that takes historical revenue data as input and returns a revenue forecast.
 * - GenerateRevenueForecastInput: The input type for the generateRevenueForecast function, defining the structure of the historical revenue data.
 * - GenerateRevenueForecastOutput: The output type for the generateRevenueForecast function, defining the structure of the revenue forecast.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRevenueForecastInputSchema = z.object({
  monthlyRevenueData: z
    .array(
      z.object({
        month: z.string().describe('The month for which revenue data is provided (YYYY-MM format).'),
        d2cRevenue: z.number().describe('The direct-to-consumer revenue for the specified month.'),
        previousYearRevenue: z
          .number()
          .optional()
          .describe('The revenue for the same month in the previous year (optional).'),
      })
    )
    .describe('An array of monthly revenue data, including D2C revenue and optional previous year revenue.'),
  rolling12MonthTotal: z.number().describe('The current rolling 12-month total revenue.'),
});

export type GenerateRevenueForecastInput = z.infer<typeof GenerateRevenueForecastInputSchema>;

const GenerateRevenueForecastOutputSchema = z.object({
  forecast: z
    .array(
      z.object({
        month: z.string().describe('The month for which the revenue is forecasted (YYYY-MM format).'),
        predictedRevenue: z.number().describe('The predicted revenue for the specified month.'),
        confidenceIntervalLow: z
          .number()
          .optional()
          .describe('The lower bound of the confidence interval for the prediction.'),
        confidenceIntervalHigh: z
          .number()
          .optional()
          .describe('The upper bound of the confidence interval for the prediction.'),
      })
    )
    .describe('An array of monthly revenue forecasts with predicted revenue and optional confidence intervals.'),
  summary: z.string().describe('A summary of the revenue forecast, including key trends and insights.'),
});

export type GenerateRevenueForecastOutput = z.infer<typeof GenerateRevenueForecastOutputSchema>;

export async function generateRevenueForecast(input: GenerateRevenueForecastInput): Promise<GenerateRevenueForecastOutput> {
  return generateRevenueForecastFlow(input);
}

const generateRevenueForecastPrompt = ai.definePrompt({
  name: 'generateRevenueForecastPrompt',
  input: {schema: GenerateRevenueForecastInputSchema},
  output: {schema: GenerateRevenueForecastOutputSchema},
  prompt: `You are an experienced financial analyst specializing in revenue forecasting.

  Based on the historical monthly revenue data provided, generate a forecast for the next 6 months.

  Consider the following factors when generating the forecast:
  - Trends in D2C revenue
  - Seasonality (if any) based on previous year revenue data
  - The current rolling 12-month total revenue

  Present the forecast in a structured format with the predicted revenue for each month, and include a summary of the key trends and insights.

  Historical Revenue Data:
  {{#each monthlyRevenueData}}
  - Month: {{month}}, D2C Revenue: {{d2cRevenue}}{{#if previousYearRevenue}}, Previous Year Revenue: {{previousYearRevenue}}{{/if}}
  {{/each}}

Current Rolling 12-Month Total Revenue: {{rolling12MonthTotal}}`,
});

const generateRevenueForecastFlow = ai.defineFlow(
  {
    name: 'generateRevenueForecastFlow',
    inputSchema: GenerateRevenueForecastInputSchema,
    outputSchema: GenerateRevenueForecastOutputSchema,
  },
  async input => {
    const {output} = await generateRevenueForecastPrompt(input);
    return output!;
  }
);
