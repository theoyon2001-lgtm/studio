'use server';
/**
 * @fileOverview An AI assistant that analyzes sales, revenue, and performance reports
 * and generates concise summaries and actionable insights.
 *
 * - analyticsInsightGeneration - A function that handles the generation of analytics insights.
 * - AnalyticsInsightInput - The input type for the analyticsInsightGeneration function.
 * - AnalyticsInsightOutput - The return type for the analyticsInsightGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyticsInsightInputSchema = z.object({
  salesReport: z
    .string()
    .describe('A detailed sales report, potentially in JSON or plain text format.'),
  revenueReport: z
    .string()
    .describe('A detailed revenue report, potentially in JSON or plain text format.'),
  performanceReport: z
    .string()
    .describe('A report summarizing organizer and event performance.'),
});
export type AnalyticsInsightInput = z.infer<typeof AnalyticsInsightInputSchema>;

const AnalyticsInsightOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided reports.'),
  actionableInsights: z
    .array(z.string())
    .describe('A list of actionable recommendations based on the analysis.'),
});
export type AnalyticsInsightOutput = z.infer<typeof AnalyticsInsightOutputSchema>;

export async function analyticsInsightGeneration(
  input: AnalyticsInsightInput
): Promise<AnalyticsInsightOutput> {
  return analyticsInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyticsInsightPrompt',
  input: {schema: AnalyticsInsightInputSchema},
  output: {schema: AnalyticsInsightOutputSchema},
  prompt: `You are an AI assistant for a Super Admin of a ticket selling website called TicketFlow.
Your goal is to analyze the provided sales, revenue, and performance reports and generate a concise summary and a list of actionable insights.

Here are the reports:

--- Sales Report ---
{{{salesReport}}}

--- Revenue Report ---
{{{revenueReport}}}

--- Performance Report ---
{{{performanceReport}}}

Carefully analyze all reports to identify key trends, successes, areas for improvement, and potential issues.
Then, provide a summary and a list of actionable insights.
`,
});

const analyticsInsightFlow = ai.defineFlow(
  {
    name: 'analyticsInsightFlow',
    inputSchema: AnalyticsInsightInputSchema,
    outputSchema: AnalyticsInsightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
