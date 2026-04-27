'use server';
/**
 * @fileOverview A Genkit flow for automatically generating engaging and optimized product descriptions.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  keywords: z
    .array(z.string())
    .describe('A list of keywords relevant to the product. E.g., "durable", "waterproof", "portable".'),
  features: z
    .array(z.string())
    .describe('A list of key features of the product. E.g., "made from recycled materials", "long battery life".'),
  targetAudience: z
    .string()
    .optional()
    .describe('Optional: The target audience for this product. E.g., "outdoor enthusiasts", "students".'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated engaging and optimized product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specialized in creating engaging and optimized product descriptions for e-commerce.

Generate a compelling product description based on the following information:

Product Name: {{{productName}}}

Keywords: {{#each keywords}}- {{{this}}}
{{/each}}

Features: {{#each features}}- {{{this}}}
{{/each}}

{{#if targetAudience}}Target Audience: {{{targetAudience}}}
{{/if}}

Focus on highlighting the benefits of the product to the customer and incorporate the keywords naturally. The description should be professional, enticing, and optimized for online sales. Ensure the output is a single, coherent paragraph or a series of short, impactful paragraphs, structured to be easily readable.
`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
