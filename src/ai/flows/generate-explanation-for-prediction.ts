'use server';

/**
 * @fileOverview Generates an explanation for a fracture prediction.
 *
 * - generateExplanationForPrediction - A function that generates the explanation.
 * - GenerateExplanationInput - The input type for the generateExplanationForPrediction function.
 * - GenerateExplanationOutput - The return type for the generateExplanationForPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExplanationInputSchema = z.object({
  prediction: z
    .enum(['Fractured', 'Not Fractured', 'Possibly Fractured'])
    .describe('The AI prediction of the X-ray image.'),
  confidence: z.number().describe('The confidence score of the prediction.'),
});
export type GenerateExplanationInput = z.infer<typeof GenerateExplanationInputSchema>;

const GenerateExplanationOutputSchema = z.object({
  explanation: z.string().describe('A short explanation of the prediction.'),
});
export type GenerateExplanationOutput = z.infer<typeof GenerateExplanationOutputSchema>;

export async function generateExplanationForPrediction(
  input: GenerateExplanationInput
): Promise<GenerateExplanationOutput> {
  return generateExplanationForPredictionFlow(input);
}

const generateExplanationPrompt = ai.definePrompt({
  name: 'generateExplanationPrompt',
  input: {schema: GenerateExplanationInputSchema},
  output: {schema: GenerateExplanationOutputSchema},
  prompt: `You are an AI assistant explaining medical predictions to a user.

  Given the prediction of {{{prediction}}} with confidence {{{confidence}}}, generate a short explanation of why the AI made that prediction.
  The explanation should be easy to understand and avoid technical jargon.
  Be reassuring and acknowledge the limitations of AI in medical diagnosis.
  Example:
  Prediction: Fractured, Confidence: 0.85, Explanation: The AI has determined that there is a likely fracture, according to the high confidence score. It is still important to follow up with a medical professional.
  `,
});

const generateExplanationForPredictionFlow = ai.defineFlow(
  {
    name: 'generateExplanationForPredictionFlow',
    inputSchema: GenerateExplanationInputSchema,
    outputSchema: GenerateExplanationOutputSchema,
  },
  async input => {
    const {output} = await generateExplanationPrompt(input);
    return output!;
  }
);
