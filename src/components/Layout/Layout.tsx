import { Navigation } from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="md:pl-64">
        <div className="pt-16 md:pt-0">
          {children}
        </div>
      </main>
    </div>
  );
}