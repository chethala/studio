'use client';

import { useState } from 'react';
import { generatePersonalizedSummary } from '@/ai/flows/generate-personalized-summary';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type SummaryProps = {
  initialSummary: string;
  skills: { name: string; level: number }[];
  education: { degree: string; institution: string; period: string }[];
  achievements: { title: string; description: string }[];
  certifications: { name: string; issuer: string; date: string }[];
};

export function Summary({ initialSummary, skills, education, achievements, certifications }: SummaryProps) {
  const [summary, setSummary] = useState(initialSummary);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const result = await generatePersonalizedSummary({
        skills: skills.map(s => s.name),
        education: education.map(e => `${e.degree} at ${e.institution}`).join(', '),
        achievements: achievements.map(a => a.title),
        certifications: certifications.map(c => c.name),
      });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error generating summary:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate a new summary. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Professional Summary</CardTitle>
        <CardDescription>A brief overview of your profile and aspirations.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{summary}</p>
        <Button onClick={handleGenerateSummary} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {isLoading ? 'Generating...' : 'Generate with AI'}
        </Button>
      </CardContent>
    </Card>
  );
}
