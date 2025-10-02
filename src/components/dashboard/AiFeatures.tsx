'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { analyzeRevenueData } from '@/ai/flows/revenue-insights';
import type { RevenueData } from '@/lib/types';

interface AiFeaturesProps {
  onGenerateForecast: () => void;
  isGeneratingForecast: boolean;
  revenueData: RevenueData;
}

export default function AiFeatures({ onGenerateForecast, isGeneratingForecast, revenueData }: AiFeaturesProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [isAnalyzing, startAnalyzingTransition] = useTransition();
  const { toast } = useToast();

  const handleAnalyze = () => {
    startAnalyzingTransition(async () => {
      setInsights(null);
      toast({ title: "Analyzing Data...", description: "AI is looking for insights." });
      try {
        const rolling12MonthTotal = revenueData.slice(-12).reduce((acc, cur) => acc + cur.d2cRevenue, 0);
        const input = {
          monthlyRevenueData: revenueData,
          rolling12MonthTotal,
          selectedFields: ['d2cRevenue', 'previousYearRevenue'],
        };
        const result = await analyzeRevenueData(input);
        setInsights(result.insights);
        toast({ title: "Analysis Complete", description: "Insights generated below." });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: 'Could not generate insights at this time.',
        });
        console.error(error);
      }
    });
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Wand2 className="w-5 h-5 text-primary"/>
        AI-Powered Tools
      </h3>
      <div className="space-y-4">
        <Button onClick={onGenerateForecast} disabled={isGeneratingForecast} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          {isGeneratingForecast ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Revenue Forecast
        </Button>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="w-full" variant="outline">
          {isAnalyzing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          Get Revenue Insights
        </Button>

        {insights && (
          <Alert className="mt-4 animate-in fade-in-50">
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>AI Revenue Insights</AlertTitle>
            <AlertDescription className="text-foreground">
              {insights}
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
