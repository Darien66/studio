'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing revenue data and inferring relationships
 * between different variables to identify effective strategies for generating new revenue sources.
 *
 * - analyzeRevenueData - A function that takes revenue data as input and returns insights on revenue generation strategies.
 * - AnalyzeRevenueDataInput - The input type for the analyzeRevenueData function.
 * - AnalyzeRevenueDataOutput - The return type for the analyzeRevenueData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRevenueDataInputSchema = z.object({
  monthlyRevenueData: z.array(
    z.object({
      month: z.string().describe('The month for which revenue data is provided (e.g., January, February).'),
      d2cRevenue: z.number().describe('The direct-to-consumer revenue for the month.'),
      previousYearRevenue: z.number().describe('The revenue for the same month in the previous year.'),
    })
  ).describe('An array of monthly revenue data objects, including D2C revenue and previous year revenue.'),
  rolling12MonthTotal: z.number().describe('The rolling 12-month total revenue.'),
  selectedFields: z.array(z.string()).describe('The revenue fields selected by the user for analysis.'),
});

export type AnalyzeRevenueDataInput = z.infer<typeof AnalyzeRevenueDataInputSchema>;

const AnalyzeRevenueDataOutputSchema = z.object({
  insights: z.string().describe('Insights into the most effective variables/fields for generating new revenue sources.'),
});

export type AnalyzeRevenueDataOutput = z.infer<typeof AnalyzeRevenueDataOutputSchema>;

export async function analyzeRevenueData(input: AnalyzeRevenueDataInput): Promise<AnalyzeRevenueDataOutput> {
  return analyzeRevenueDataFlow(input);
}

const analyzeRevenueDataPrompt = ai.definePrompt({
  name: 'analyzeRevenueDataPrompt',
  input: {schema: AnalyzeRevenueDataInputSchema},
  output: {schema: AnalyzeRevenueDataOutputSchema},
  prompt: `You are an expert business analyst specializing in revenue generation strategies.

You will analyze the provided revenue data, including monthly D2C revenue, previous year revenue, rolling 12-month total, and selected fields, to identify the most effective variables/fields for generating new revenue sources.

Based on the data, provide insights into which strategies are working well and which areas need improvement.

Monthly Revenue Data:
{{#each monthlyRevenueData}}
  Month: {{this.month}}, D2C Revenue: {{this.d2cRevenue}}, Previous Year Revenue: {{this.previousYearRevenue}}
{{/each}}

Rolling 12-Month Total: {{rolling12MonthTotal}}

Selected Fields: {{selectedFields}}

Give an overview of the variables and their relationships with one another.
Infer which revenue generating strategies are most effective. Limit to one paragraph.`,
});

const analyzeRevenueDataFlow = ai.defineFlow(
  {
    name: 'analyzeRevenueDataFlow',
    inputSchema: AnalyzeRevenueDataInputSchema,
    outputSchema: AnalyzeRevenueDataOutputSchema,
  },
  async input => {
    const {output} = await analyzeRevenueDataPrompt(input);
    return output!;
  }
);
