'use server';

/**
 * @fileOverview Suggests learning paths tailored to user goals, considering their current skills.
 *
 * - suggestLearningPaths - A function that suggests learning paths.
 * - SuggestLearningPathsInput - The input type for the suggestLearningPaths function.
 * - SuggestLearningPathsOutput - The return type for the suggestLearningPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLearningPathsInputSchema = z.object({
  userSkills: z
    .string()
    .describe('The current skills and experience level of the user.'),
  careerGoals: z.string().describe('The short-term and long-term career goals of the user.'),
  hardSkills: z.string().describe('A list of hard skills to consider when suggesting learning paths.'),
  softSkills: z.string().describe('A list of soft skills to consider when suggesting learning paths.'),
});
export type SuggestLearningPathsInput = z.infer<typeof SuggestLearningPathsInputSchema>;

const SuggestLearningPathsOutputSchema = z.object({
  learningPaths: z
    .string()
    .describe('A list of suggested learning paths tailored to the user goals.'),
});
export type SuggestLearningPathsOutput = z.infer<typeof SuggestLearningPathsOutputSchema>;

export async function suggestLearningPaths(
  input: SuggestLearningPathsInput
): Promise<SuggestLearningPathsOutput> {
  return suggestLearningPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLearningPathsPrompt',
  input: {schema: SuggestLearningPathsInputSchema},
  output: {schema: SuggestLearningPathsOutputSchema},
  prompt: `You are an AI career coach who helps users to achieve their career goals by suggesting tailored learning paths.

Consider the user's current skills and experience level, their short-term and long-term career goals, and the hard and soft skills that are relevant to their goals.

Suggest learning paths that are efficient and effective for acquiring the skills needed for their desired career.

User Skills: {{{userSkills}}}
Career Goals: {{{careerGoals}}}
Hard Skills: {{{hardSkills}}}
Soft Skills: {{{softSkills}}}

Learning Paths:`,
});

const suggestLearningPathsFlow = ai.defineFlow(
  {
    name: 'suggestLearningPathsFlow',
    inputSchema: SuggestLearningPathsInputSchema,
    outputSchema: SuggestLearningPathsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
