'use server';

/**
 * @fileOverview This file defines a Genkit flow to dynamically generate a disclaimer based on the AI's confidence score.
 *
 * - generateDisclaimer - A function that generates a disclaimer.
 * - GenerateDisclaimerInput - The input type for the generateDisclaimer function.
 * - GenerateDisclaimerOutput - The return type for the generateDisclaimer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDisclaimerInputSchema = z.object({
  confidenceScore: z
    .number()
    .describe('The confidence score of the AI prediction, ranging from 0 to 1.'),
});
export type GenerateDisclaimerInput = z.infer<typeof GenerateDisclaimerInputSchema>;

const GenerateDisclaimerOutputSchema = z.object({
  disclaimer: z.string().describe('The dynamically generated disclaimer text.'),
});
export type GenerateDisclaimerOutput = z.infer<typeof GenerateDisclaimerOutputSchema>;

export async function generateDisclaimer(input: GenerateDisclaimerInput): Promise<GenerateDisclaimerOutput> {
  return generateDisclaimerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDisclaimerPrompt',
  input: {schema: GenerateDisclaimerInputSchema},
  output: {schema: GenerateDisclaimerOutputSchema},
  prompt: `You are an AI assistant that generates disclaimers for a bone fracture detection tool.

  Based on the confidence score of the AI's prediction, generate a disclaimer that emphasizes the tool's limitations and the need for professional medical advice.

  If the confidence score is high (above 0.8), the disclaimer should still recommend consulting a doctor for confirmation.
  If the confidence score is medium (between 0.5 and 0.8), the disclaimer should strongly advise seeking a medical professional's opinion.
  If the confidence score is low (below 0.5), the disclaimer should state that the result is unreliable and a medical assessment is essential.

  Confidence Score: {{confidenceScore}}

  Disclaimer: `,
});

const generateDisclaimerFlow = ai.defineFlow(
  {
    name: 'generateDisclaimerFlow',
    inputSchema: GenerateDisclaimerInputSchema,
    outputSchema: GenerateDisclaimerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
