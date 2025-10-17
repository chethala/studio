'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestLearningPaths } from '@/ai/flows/suggest-learning-paths';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Rocket, Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  userSkills: z.string().min(10, 'Please describe your current skills in more detail.'),
  careerGoals: z.string().min(10, 'Please describe your career goals in more detail.'),
  hardSkills: z.string().min(3, 'Please list at least one hard skill.'),
  softSkills: z.string().min(3, 'Please list at least one soft skill.'),
});

export function LearningPathForm() {
  const [learningPath, setLearningPath] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSkills: 'Beginner in React, Node.js, and basic web development.',
      careerGoals: 'Become a full-stack developer within 2 years, specializing in MERN stack.',
      hardSkills: 'JavaScript, React, Node.js, Express, MongoDB, HTML, CSS',
      softSkills: 'Problem-solving, Teamwork, Communication',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setLearningPath('');
    try {
      const result = await suggestLearningPaths(values);
      setLearningPath(result.learningPaths);
    } catch (error) {
      console.error('Error generating learning path:', error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate a learning path. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Define Your Journey</CardTitle>
          <CardDescription>Fill in your details, and our AI will suggest a custom learning path for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="userSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Current Skills</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Proficient in Python, beginner in JavaScript..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="careerGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Career Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Become a Senior DevOps Engineer in 5 years." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="hardSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hard Skills to Focus On</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., React, AWS, Docker" {...field} />
                    </FormControl>
                    <FormDescription>Comma-separated list of technical skills.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="softSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soft Skills to Develop</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Leadership, Public Speaking" {...field} />
                    </FormControl>
                    <FormDescription>Comma-separated list of interpersonal skills.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                {isLoading ? 'Generating...' : 'Generate My Path'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Rocket className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline">Suggested Learning Path</CardTitle>
          </div>
          <CardDescription>Your AI-generated roadmap to success.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
              <p>Crafting your personal journey...</p>
            </div>
          )}
          {learningPath && !isLoading && (
             <div className="max-w-none text-muted-foreground whitespace-pre-wrap font-body text-sm">
               {learningPath}
            </div>
          )}
          {!learningPath && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <Rocket className="w-16 h-16 mb-4" />
              <p className="font-semibold">Your path awaits!</p>
              <p>Fill out the form to generate your personalized learning path.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
