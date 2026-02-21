'use server';
/**
 * @fileOverview An AI agent for generating marketing content such as promo codes,
 * campaign messages, push notifications, and email templates.
 *
 * - generateMarketingContent - A function that handles the marketing content generation process.
 * - MarketingContentInput - The input type for the generateMarketingContent function.
 * - MarketingContentOutput - The return type for the generateMarketingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketingContentInputSchema = z.object({
  eventType: z.string().optional().describe('The type of event (e.g., Concert, Conference, Festival).'),
  eventName: z.string().optional().describe('The name of the event (e.g., Summer Music Fest).'),
  eventDate: z.string().optional().describe('The date or date range of the event (e.g., July 15-17, 2024).'),
  eventLocation: z.string().optional().describe('The location of the event (e.g., Central Park).'),
  campaignGoal: z.string().describe('The main goal of the marketing campaign (e.g., Increase ticket sales by 20%, Promote early bird discounts).'),
  targetAudience: z.string().describe('The target audience for the marketing content (e.g., Young adults interested in indie music, Professionals seeking networking opportunities).'),
  contentType: z.enum(['promoCode', 'campaignMessage', 'pushNotification', 'emailTemplate', 'sms']).describe('The type of marketing content to generate.'),
  promoCodeDetails: z.string().optional().describe('Specific details for a promo code, if applicable (e.g., "FLASH20 for 20% off for first 100 tickets").'),
});
export type MarketingContentInput = z.infer<typeof MarketingContentInputSchema>;

const MarketingContentOutputSchema = z.object({
  generatedContent: z.string().describe('The generated marketing copy.'),
  contentType: z.enum(['promoCode', 'campaignMessage', 'pushNotification', 'emailTemplate', 'sms']).describe('The type of marketing content generated, echoing the input.'),
});
export type MarketingContentOutput = z.infer<typeof MarketingContentOutputSchema>;

export async function generateMarketingContent(input: MarketingContentInput): Promise<MarketingContentOutput> {
  return marketingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'marketingContentPrompt',
  input: {schema: MarketingContentInputSchema},
  output: {schema: MarketingContentOutputSchema},
  prompt: `You are an expert marketing copywriter for "TicketFlow", a leading ticket selling website. Your task is to generate compelling, engaging, and persuasive marketing content based on the provided event details and campaign goals. The content should be tailored for the specified target audience and designed to drive urgency and highlight key benefits.

Here are the details:
{{#if eventType}}Event Type: {{{eventType}}}{{/if}}
{{#if eventName}}Event Name: {{{eventName}}}{{/if}}
{{#if eventDate}}Event Date: {{{eventDate}}}{{/if}}
{{#if eventLocation}}Event Location: {{{eventLocation}}}{{/if}}
Campaign Goal: {{{campaignGoal}}}
Target Audience: {{{targetAudience}}}
Content Type: {{{contentType}}}
{{#if promoCodeDetails}}Promo Code Details: {{{promoCodeDetails}}}{{/if}}

Based on the 'Content Type', generate the appropriate marketing copy:

-   **If 'promoCode'**: Generate a creative and attention-grabbing announcement for the promo code. Include usage instructions and emphasize the benefit.
-   **If 'campaignMessage'**: Create a short, impactful, and versatile message suitable for general marketing channels (social media, website banners).
-   **If 'pushNotification'**: Craft a concise, urgent, and attention-grabbing push notification (max 160 characters) to prompt immediate action.
-   **If 'sms'**: Create a very short, impactful SMS message (max 160 chars) with a clear CTA and sense of urgency.
-   **If 'emailTemplate'**: Provide a full email draft including a compelling subject line, a engaging body that highlights event benefits and call to action, and closing remarks. Ensure it's ready to be sent.

Your response should only contain the generated content for the specified 'contentType'. Do not include any introductory or concluding remarks outside the content itself. Ensure the output is formatted as a JSON object matching the MarketingContentOutputSchema.`,
});

const marketingContentFlow = ai.defineFlow(
  {
    name: 'marketingContentFlow',
    inputSchema: MarketingContentInputSchema,
    outputSchema: MarketingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
