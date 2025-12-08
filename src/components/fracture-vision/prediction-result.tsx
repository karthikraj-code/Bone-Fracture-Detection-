import type { PredictionResultData } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertTriangle, Sparkles } from 'lucide-react';
import type { FC } from 'react';

interface PredictionResultProps {
  result: PredictionResultData;
}

const PredictionResult: FC<PredictionResultProps> = ({ result }) => {
  const { prediction, confidence, explanation, disclaimer } = result;

  const getBadgeVariant = (): 'destructive' | 'secondary' | 'default' => {
    switch (prediction) {
      case 'Fractured':
        return 'destructive';
      case 'Possibly Fractured':
        return 'secondary';
      case 'Not Fractured':
        return 'default';
      default:
        return 'default';
    }
  };

  const getConfidenceColorClass = () => {
    switch (prediction) {
      case 'Fractured':
        return 'text-destructive';
      case 'Possibly Fractured':
        return 'text-yellow-500';
      case 'Not Fractured':
        return 'text-green-500';
      default:
        return 'text-foreground';
    }
  };
  
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-2xl font-bold">Analysis Complete</CardTitle>
          <Badge variant={getBadgeVariant()} className="text-sm self-start sm:self-center">
            {prediction}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">
            Confidence Score
          </h3>
          <div className="flex items-center gap-4">
            <Progress value={confidence * 100} className="h-3 flex-1" />
            <span
              className={cn(
                'font-semibold text-lg',
                getConfidenceColorClass()
              )}
            >
              {(confidence * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <Alert>
          <Sparkles className="h-4 w-4" />
          <AlertTitle>AI Explanation</AlertTitle>
          <AlertDescription>{explanation}</AlertDescription>
        </Alert>

        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Important Disclaimer</AlertTitle>
          <AlertDescription>
            {disclaimer} This tool is for educational purposes only and is not a
            substitute for professional medical advice, diagnosis, or treatment.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
};

export default PredictionResult;
