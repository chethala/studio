'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a personalized summary for a user's portfolio.
 *
 * The flow takes user information such as skills, education, achievements, and certifications as input.
 * It then uses a language model to generate a compelling summary that highlights the user's qualifications.
 *
 * @interface GeneratePersonalizedSummaryInput - Defines the input schema for the flow.
 * @interface GeneratePersonalizedSummaryOutput - Defines the output schema for the flow.
 * @function generatePersonalizedSummary - The main function to trigger the summary generation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const GeneratePersonalizedSummaryInputSchema = z.object({
  skills: z.array(z.string()).describe('List of skills.'),
  education: z.string().describe('Educational background.'),
  achievements: z.array(z.string()).describe('List of achievements.'),
  certifications: z.array(z.string()).describe('List of certifications.'),
});
export type GeneratePersonalizedSummaryInput = z.infer<typeof GeneratePersonalizedSummaryInputSchema>;

// Define the output schema
const GeneratePersonalizedSummaryOutputSchema = z.object({
  summary: z.string().describe('A personalized summary generated based on the input data.'),
  progress: z.string().describe('A short summary of what was generated.')
});
export type GeneratePersonalizedSummaryOutput = z.infer<typeof GeneratePersonalizedSummaryOutputSchema>;

// Define the main function that will be called from the client
export async function generatePersonalizedSummary(input: GeneratePersonalizedSummaryInput): Promise<GeneratePersonalizedSummaryOutput> {
  return generatePersonalizedSummaryFlow(input);
}

// Define the prompt
const personalizedSummaryPrompt = ai.definePrompt({
  name: 'personalizedSummaryPrompt',
  input: {schema: GeneratePersonalizedSummaryInputSchema},
  output: {schema: GeneratePersonalizedSummaryOutputSchema},
  prompt: `You are a professional resume writer. Create a compelling and personalized summary for a portfolio based on the following information:\n\nSkills: {{#each skills}}{{{this}}}, {{/each}}\nEducation: {{{education}}}\nAchievements: {{#each achievements}}{{{this}}}, {{/each}}\nCertifications: {{#each certifications}}{{{this}}}, {{/each}}\n\nWrite a concise and engaging summary that highlights the candidate's key qualifications and experiences. `,
});

// Define the flow
const generatePersonalizedSummaryFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedSummaryFlow',
    inputSchema: GeneratePersonalizedSummaryInputSchema,
    outputSchema: GeneratePersonalizedSummaryOutputSchema,
  },
  async input => {
    const {output} = await personalizedSummaryPrompt(input);
    return {
      ...output!,
      progress: "Generated a personalized summary based on the user's skills, education, achievements, and certifications."
    };
  }
);
