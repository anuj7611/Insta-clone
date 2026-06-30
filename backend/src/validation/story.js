import { z } from "zod";

export const createStorySchema = z.object({
  url: z.string(),
});
