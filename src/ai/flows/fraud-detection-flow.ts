'use server';
/**
 * @fileOverview An AI tool to analyze user activity and flag potentially fraudulent users or transactions.
 *
 * - detectFraud - A function that handles the fraud detection process.
 * - FraudDetectionInput - The input type for the detectFraud function.
 * - FraudDetectionOutput - The return type for the detectFraud function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FraudDetectionInputSchema = z.object({
  userActivity: z.string().describe('A summary or log of the user\'s activity on the platform.'),
  ipLogs: z.string().describe('Logs related to the user\'s IP addresses and access patterns.'),
  deviceFingerprints: z.string().describe('Details identifying the user\'s device(s).'),
  purchasingBehaviors: z.string().describe('A summary of the user\'s transaction history and purchasing patterns.'),
});
export type FraudDetectionInput = z.infer<typeof FraudDetectionInputSchema>;

const FraudDetectionOutputSchema = z.object({
  isFraudulent: z.boolean().describe('True if the user or transaction is identified as potentially fraudulent.'),
  reason: z.string().describe('A detailed explanation for the fraud detection.'),
});
export type FraudDetectionOutput = z.infer<typeof FraudDetectionOutputSchema>;

export async function detectFraud(input: FraudDetectionInput): Promise<FraudDetectionOutput> {
  return fraudDetectionFlow(input);
}

const fraudDetectionPrompt = ai.definePrompt({
  name: 'fraudDetectionPrompt',
  input: { schema: FraudDetectionInputSchema },
  output: { schema: FraudDetectionOutputSchema },
  prompt: `You are an expert fraud detection analyst. Your task is to analyze user data and determine if there is potential fraudulent activity.
Consider the following information to make your assessment. Provide a clear 'isFraudulent' boolean and a 'reason' for your determination.

User Activity:
{{{userActivity}}}

IP Logs:
{{{ipLogs}}}

Device Fingerprints:
{{{deviceFingerprints}}}

Purchasing Behaviors:
{{{purchasingBehaviors}}}

Based on the provided information, is this user or transaction potentially fraudulent?
`,
});

const fraudDetectionFlow = ai.defineFlow(
  {
    name: 'fraudDetectionFlow',
    inputSchema: FraudDetectionInputSchema,
    outputSchema: FraudDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await fraudDetectionPrompt(input);
    if (!output) {
      throw new Error('Fraud detection prompt did not return an output.');
    }
    return output;
  }
);
