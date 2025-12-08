import AnalysisTool from '@/components/fracture-vision/analysis-tool';
import Header from '@/components/fracture-vision/header';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-8">
        <AnalysisTool />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Fracture Vision &copy; {new Date().getFullYear()}. All Rights Reserved.</p>
        <p className="mt-1">
          This is an educational demo and not a medical diagnostic tool.
        </p>
      </footer>
    </div>
  );
}
