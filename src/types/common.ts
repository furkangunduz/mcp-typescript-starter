import { z } from 'zod';

export const ToolResponseSchema = z.object({
  content: z.array(
    z.object({
      type: z.literal('text'),
      text: z.string(),
    })
  ),
});

export type ToolResponse = z.infer<typeof ToolResponseSchema>;

