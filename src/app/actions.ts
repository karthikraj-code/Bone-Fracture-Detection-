'use server';

import { generateDisclaimer } from '@/ai/flows/generate-disclaimer';
import { generateExplanationForPrediction } from '@/ai/flows/generate-explanation-for-prediction';
import { z } from 'zod';

const predictionTypes = ['Fractured', 'Not Fractured', 'Possibly Fractured'] as const;

type Prediction = (typeof predictionTypes)[number];

export interface PredictionResultData {
  prediction: Prediction;
  confidence: number;
  explanation: string;
  disclaimer: string;
}

export interface AnalyzeImageState {
  error?: string | null;
  data?: PredictionResultData | null;
  success: boolean;
}

const schema = z.object({
  image: z
    .instanceof(File)
    .refine((file) => file.size > 0, { message: 'An X-ray image is required.' })
    .refine((file) => file.type.startsWith('image/'), { message: 'Invalid file type. Please upload an image.' }),
});

export async function analyzeImage(prevState: AnalyzeImageState | null, formData: FormData): Promise<AnalyzeImageState> {
  try {
    const validatedFields = schema.safeParse({
      image: formData.get('image'),
    });

    if (!validatedFields.success) {
      return {
        success: false,
        error: validatedFields.error.flatten().fieldErrors.image?.[0] ?? 'Invalid input.',
      };
    }

    // Simulate model processing time
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulate model output
    const confidence = Math.random() * (0.98 - 0.4) + 0.4; // Confidence between 40% and 98%
    let prediction: Prediction;
    if (confidence > 0.85) {
      prediction = 'Fractured';
    } else if (confidence > 0.6) {
      prediction = 'Possibly Fractured';
    } else {
      prediction = 'Not Fractured';
    }

    // Generate explanation and disclaimer using AI
    const [explanationResult, disclaimerResult] = await Promise.all([
      generateExplanationForPrediction({ prediction, confidence }),
      generateDisclaimer({ confidenceScore: confidence }),
    ]);

    if (!explanationResult?.explanation || !disclaimerResult?.disclaimer) {
      throw new Error('Failed to generate AI content.');
    }

    return {
      success: true,
      data: {
        prediction,
        confidence,
        explanation: explanationResult.explanation,
        disclaimer: disclaimerResult.disclaimer,
      },
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      data: null,
      error: 'An unexpected error occurred during analysis. Please try again.',
    };
  }
}
