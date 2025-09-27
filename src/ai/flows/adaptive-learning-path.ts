'use server';

/**
 * @fileOverview A flow that dynamically adjusts the learning path based on user performance.
 *
 * - adjustLearningPath - A function that adjusts the learning path based on user performance.
 * - AdjustLearningPathInput - The input type for the adjustLearningPath function.
 * - AdjustLearningPathOutput - The return type for the adjustLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustLearningPathInputSchema = z.object({
  performanceData: z
    .record(z.number())
    .describe(
      'A record of the user performance on practice exams and exercises. The keys are the topic names and the values are the user scores for those topics.'
    ),
  learningStyle: z
    .string()
    .describe(
      'The learning style of the user (visual, auditory, kinesthetic).'
    ),
  resourcePreferences: z
    .array(z.string())
    .describe(
      'The user preferred resources (videos, PDFs, exercises, etc.).'
    ),
  availableTime: z
    .number()
    .describe('The amount of time the user has available to study per week.'),
  studyGoal: z
    .string()
    .describe(
      'The study goal of the user (e.g., pass the exam, improve a specific topic).'
    ),
});
export type AdjustLearningPathInput = z.infer<typeof AdjustLearningPathInputSchema>;

const AdjustLearningPathOutputSchema = z.object({
  suggestedTopics: z
    .array(z.string())
    .describe(
      'The topics the user should focus on based on their performance and study goals.'
    ),
  suggestedResources: z
    .array(z.string())
    .describe(
      'The resources the user should use based on their learning style and preferences.'
    ),
  weeklyStudyPlan: z
    .string()
    .describe(
      'A weekly study plan tailored to the user performance, study goal and available time.'
    ),
});
export type AdjustLearningPathOutput = z.infer<typeof AdjustLearningPathOutputSchema>;

export async function adjustLearningPath(
  input: AdjustLearningPathInput
): Promise<AdjustLearningPathOutput> {
  return adjustLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustLearningPathPrompt',
  input: {schema: AdjustLearningPathInputSchema},
  output: {schema: AdjustLearningPathOutputSchema},
  prompt: `You are an adaptive learning assistant specialized in creating study plans for the UANL psychology admission exam, including the EXANI-II and the FAPSI.

  Based on the user's performance data, learning style, resource preferences, available time, and study goal, suggest the topics the user should focus on, the resources they should use, and a weekly study plan, adapting to their needs in real-time.

  Consider the following:
  - The user is preparing for both the EXANI-II and the FAPSI exams.
  - The EXANI-II covers Español, Matemáticas, Ciencias Sociales, Ciencias Naturales, and Habilidades Cognitivas.
  - The FAPSI exam evaluates personality, aptitudes, and abilities.

  Performance Data: {{{performanceData}}}
  Learning Style: {{{learningStyle}}}
  Resource Preferences: {{{resourcePreferences}}}
  Available Time: {{{availableTime}}} hours per week
  Study Goal: {{{studyGoal}}}

  Topics to focus on:
  Resources to use:
  Weekly study plan:`, // Ensure that the prompt guides the LLM to output a structured response that aligns with the output schema
});

const adjustLearningPathFlow = ai.defineFlow(
  {
    name: 'adjustLearningPathFlow',
    inputSchema: AdjustLearningPathInputSchema,
    outputSchema: AdjustLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
