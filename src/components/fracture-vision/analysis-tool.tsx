'use client';

import { analyzeImage, type AnalyzeImageState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FileImage, Loader2, Send, Upload } from 'lucide-react';
import Image from 'next/image';
import { useActionState, useEffect, useRef, useState, type FC, type RefObject } from 'react';
import { useFormStatus } from 'react-dom';
import PredictionResult from './prediction-result';
import ResultSkeleton from './result-skeleton';

const initialState: AnalyzeImageState = {
  error: null,
  data: null,
  success: false,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Analyze X-ray
        </>
      )}
    </Button>
  );
}

interface FormContentProps {
  imagePreview: string | null;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleDrop: (event: React.DragEvent<HTMLLabelElement>) => void;
  handleDragOver: (event: React.DragEvent<HTMLLabelElement>) => void;
  fileInputRef: RefObject<HTMLInputElement>;
}

const FormContent: FC<FormContentProps> = ({
  imagePreview,
  handleImageChange,
  handleDrop,
  handleDragOver,
  fileInputRef,
}) => {
  const placeholderImage = PlaceHolderImages.find(
    (img) => img.id === 'xray-placeholder'
  );

  return (
    <Card className="sticky top-8">
      <CardHeader>
        <CardTitle>Upload X-ray Image</CardTitle>
        <CardDescription>
          Select or drag and drop an image to begin analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label
            htmlFor="xray-image"
            className="block w-full cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <div className="relative aspect-square w-full rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/50 p-4 text-center transition-colors hover:border-primary hover:bg-muted flex flex-col items-center justify-center">
              {imagePreview || placeholderImage?.imageUrl ? (
                <Image
                  src={imagePreview || placeholderImage!.imageUrl}
                  alt="X-ray preview"
                  fill
                  className="object-contain rounded-md"
                  data-ai-hint={
                    !imagePreview ? placeholderImage?.imageHint : undefined
                  }
                />
              ) : (
                <>
                  <FileImage className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">
                      Click to upload
                    </span>{' '}
                    or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, or WEBP
                  </p>
                </>
              )}
            </div>
          </Label>
          <Input
            id="xray-image"
            name="image"
            type="file"
            className="sr-only"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/png, image/jpeg, image/webp"
            required
          />
        </div>
        <SubmitButton disabled={!imagePreview} />
      </CardContent>
    </Card>
  );
};

function ResultContent({ state }: { state: AnalyzeImageState }) {
  const { pending } = useFormStatus();

  if (pending) {
    return <ResultSkeleton />;
  }

  if (state.success && state.data) {
    return <PredictionResult result={state.data} />;
  }

  return (
    <Card className="flex min-h-[400px] w-full flex-col items-center justify-center text-center">
      <CardContent className="p-8">
        <div className="inline-block rounded-full bg-primary/10 p-4">
          <Upload className="h-10 w-10 text-primary" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold">
          Your Results Will Appear Here
        </h2>
        <p className="mt-2 text-muted-foreground">
          Upload an X-ray image and click &quot;Analyze&quot; to see the AI&apos;s
          assessment.
        </p>
      </CardContent>
    </Card>
  );
}

export default function AnalysisTool() {
  const [state, formAction] = useActionState(analyzeImage, initialState);
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // This effect runs after the form action completes
    if (formRef.current?.getAttribute('data-submitted')) {
      if (state.success && state.data) {
        toast({
          title: 'Analysis Complete',
          description: `Prediction: ${state.data.prediction}`,
        });
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (state.error) {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: state.error,
        });
        // Reset file input if there's an error so user can re-submit
        if(fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
      formRef.current?.removeAttribute('data-submitted');
    }
  }, [state, toast]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setImagePreview(null);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      if (fileInputRef.current) {
        fileInputRef.current.files = event.dataTransfer.files;
        const changeEvent = new Event('change', { bubbles: true });
        fileInputRef.current.dispatchEvent(changeEvent);
      }
      event.dataTransfer.clearData();
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <form 
      ref={formRef}
      action={formAction}
      onSubmit={() => formRef.current?.setAttribute('data-submitted', 'true')}
    >
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        <FormContent
          imagePreview={imagePreview}
          handleImageChange={handleImageChange}
          handleDrop={handleDrop}
          handleDragOver={handleDragOver}
          fileInputRef={fileInputRef}
        />
        <div ref={resultRef}>
          <ResultContent state={state} />
        </div>
      </div>
    </form>
  );
}
