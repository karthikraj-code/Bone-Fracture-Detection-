import { Bone } from 'lucide-react';
import type { FC } from 'react';

const Header: FC = () => {
  return (
    <header className="py-8">
      <div className="container mx-auto flex items-center justify-center gap-3 text-center">
        <Bone className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Fracture Vision
        </h1>
      </div>
      <p className="mt-4 text-center text-lg text-muted-foreground">
        Upload an X-ray to get an AI-powered analysis.
      </p>
    </header>
  );
};

export default Header;
