import { AreaChart } from 'lucide-react';

export default function Header() {
  return (
    <header className="px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 md:pt-8">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 text-primary p-2 rounded-lg">
           <AreaChart className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-headline">
          Revenue Insights Dashboard
        </h1>
      </div>
    </header>
  );
}
