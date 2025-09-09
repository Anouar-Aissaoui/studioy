'use server';

/**
 * @fileOverview A flow for summarizing app descriptions from a given URL.
 *
 * - summarizeAppDescription - A function that takes a URL and returns a summary of the app description.
 * - SummarizeAppDescriptionInput - The input type for the summarizeAppDescription function.
 * - SummarizeAppDescriptionOutput - The return type for the summarizeAppDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAppDescriptionInputSchema = z.object({
  url: z.string().url().describe('The URL of the app page to summarize.'),
});
export type SummarizeAppDescriptionInput = z.infer<typeof SummarizeAppDescriptionInputSchema>;

const SummarizeAppDescriptionOutputSchema = z.object({
  summary: z.string().describe('A short summary of the app description.'),
  progress: z.string().describe('Progress of the flow.')
});
export type SummarizeAppDescriptionOutput = z.infer<typeof SummarizeAppDescriptionOutputSchema>;

export async function summarizeAppDescription(input: SummarizeAppDescriptionInput): Promise<SummarizeAppDescriptionOutput> {
  return summarizeAppDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAppDescriptionPrompt',
  input: {schema: SummarizeAppDescriptionInputSchema},
  output: {schema: SummarizeAppDescriptionOutputSchema},
  prompt: `You are an expert summarizer, skilled at extracting key information from web pages.
  Summarize the content of the following URL in one short sentence:
  
  URL: {{{url}}}
  
  Summary:`, 
});

const summarizeAppDescriptionFlow = ai.defineFlow(
  {
    name: 'summarizeAppDescriptionFlow',
    inputSchema: SummarizeAppDescriptionInputSchema,
    outputSchema: SummarizeAppDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      ...output!,
      progress: 'Generated a one-sentence summary of the app from the content of the provided URL.'
    };
  }
);
