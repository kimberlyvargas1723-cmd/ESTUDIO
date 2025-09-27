/**
 * @fileOverview This file defines a Genkit flow for generating personalized practice exams based on user-selected topics from the UANL and FAPSI guides.
 *
 * - generatePersonalizedExam - A function that generates a personalized practice exam.
 * - GeneratePersonalizedExamInput - The input type for the generatePersonalizedExam function.
 * - GeneratePersonalizedExamOutput - The return type for the generatePersonalizedExam function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestionTypeSchema = z.enum(['multiple_choice', 'matching', 'true_false', 'short_answer']);

const TopicSchema = z.object({
  name: z.string().describe('The name of the topic.'),
  questionTypes: z.array(QuestionTypeSchema).describe('The types of questions to include for this topic.'),
  numQuestions: z.number().int().positive().describe('The number of questions to generate for this topic.'),
});

const GeneratePersonalizedExamInputSchema = z.object({
  topics: z.array(TopicSchema).describe('The topics to include in the practice exam.'),
  examType: z.enum(['UANL', 'FAPSI']).describe('The type of exam to generate the practice exam for.'),
  timeLimitMinutes: z.number().int().positive().optional().describe('The optional time limit for the exam in minutes.'),
});
export type GeneratePersonalizedExamInput = z.infer<typeof GeneratePersonalizedExamInputSchema>;

const QuestionSchema = z.object({
  questionText: z.string().describe('The text of the question.'),
  answer: z.string().describe('The answer to the question.'),
  questionType: QuestionTypeSchema.describe('The type of question.'),
  topic: z.string().describe('The topic of the question.'),
});

const GeneratePersonalizedExamOutputSchema = z.object({
  examQuestions: z.array(QuestionSchema).describe('The generated practice exam questions.'),
  examType: z.enum(['UANL', 'FAPSI']).describe('The type of exam generated'),
  timeLimitMinutes: z.number().int().positive().optional().describe('The time limit for the exam in minutes, if any.'),
});
export type GeneratePersonalizedExamOutput = z.infer<typeof GeneratePersonalizedExamOutputSchema>;

export async function generatePersonalizedExam(input: GeneratePersonalizedExamInput): Promise<GeneratePersonalizedExamOutput> {
  return generatePersonalizedExamFlow(input);
}

const generatePersonalizedExamPrompt = ai.definePrompt({
  name: 'generatePersonalizedExamPrompt',
  input: {schema: GeneratePersonalizedExamInputSchema},
  output: {schema: GeneratePersonalizedExamOutputSchema},
  prompt: `You are an expert in creating practice exams for the UANL and FAPSI entrance exams.

  Based on the selected topics, generate practice exam questions.

  Topics:
  {{#each topics}}
  - Topic Name: {{this.name}}
    - Question Types: {{this.questionTypes}}
    - Number of Questions: {{this.numQuestions}}
  {{/each}}

  Exam Type: {{examType}}

  Time Limit (optional): {{timeLimitMinutes}} minutes

  Instructions:
  1.  Create questions that are similar in style and difficulty to those found on the actual {{examType}} exam.
  2. Ensure a mix of question types for each topic, as specified in the input.
  3. The answer MUST be the correct answer, NOT the explanation of the answer.
  4.  Adhere to the specified time limit, if provided, when creating the exam.

  Output the exam questions in the format specified by the output schema.
  Remember that the topic of the question MUST be filled appropriately.

  The questions should be diverse, and not repetitive.
  `,
});

const generatePersonalizedExamFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedExamFlow',
    inputSchema: GeneratePersonalizedExamInputSchema,
    outputSchema: GeneratePersonalizedExamOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedExamPrompt(input);
    return output!;
  }
);
