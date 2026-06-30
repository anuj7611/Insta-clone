import { z } from "zod";

export const createPostSchema = z.object({
  contentUrls: z.array(
    z.object({
      sequenceNo: z.number().min(1).max(20),
      contentKey: z.string(),
    }),
  ),
  caption: z.string().max(50),
});