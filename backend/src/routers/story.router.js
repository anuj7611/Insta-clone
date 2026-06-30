import { Router } from "express";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";
import { validationMiddleware } from "../middleware/validation.middleware.js";
import { createStorySchema } from "../validation/story.js";
import { prisma } from "../lib/prisma.js";
import { date } from "zod";

export const storyRouter = Router();

storyRouter.post(
  "/",
  authorizationMiddleware,
  validationMiddleware(createStorySchema),
  async (req, res) => {
    const { url } = req.body;
    const userId = req.user.id;

    const createStory = await prisma.story.create({
      data: {
        url: url,
        user: {
          connect: {
            id: userId,
          },
        },
      },
    });

    res.status(201).json({ message: "story created successfully" });
  },
);

storyRouter.delete("/:id", authorizationMiddleware, async (req, res) => {
  const storyId = req.params.id;
  const userId = req.user.id;

  const story = await prisma.story.findUnique({
    where: {
      id: +storyId,
      userId: userId,
    },
  });

  if (!story) {
    return res.status(404).json({ message: "story not found" });
  }

  const deleteStory = await prisma.story.delete({
    where: {
      id: +storyId,
    },
  });

  res.status(200).json({ message: "story deleted successfully" });
});

storyRouter.put("/:id/like", authorizationMiddleware, async (req, res) => {
  const userId = req.user.id;
  const storyId = req.params.id;

  const story = await prisma.story.findUnique({
    where: {
      id: +storyId,
    },
  });

  if (!story) {
    return res.status(404).json({ message: "story not found" });
  }

  await prisma.story.update({
    where: {
      id: +storyId,
    },
    data: {
      likes: {
        create: {
          user: {
            connect: {
              id: userId,
            },
          },
        },
      },
    },
  });

  res.status(200).json({ message: "Story liked Successfully" });
});

storyRouter.put("/:id/unlike", authorizationMiddleware, async (req, res) => {
  const userId = req.user.id;
  const storyId = req.params.id;

  const story = await prisma.story.findUnique({
    where: {
      id: +storyId,
      likes: {
        some: {
          userId: userId,
        },
      },
    },
  });

  if (!story) {
    return res.status(404).json({ message: "story not found" });
  }

  await prisma.storyLike.delete({
    where: {
      storyId_userId: {
        storyId: +storyId,
        userId: userId,
      },
    },
  });

  res.status(200).json({ message: "Story unliked Successfully" });
});

storyRouter.get("/:userId", async (req, res) => {
  const { userId } = req.params;

  const stories = await prisma.story.findMany({
    where: {
      userId,
      createdAt : {
        gt : new Date()
      }
    },
  });

  res.status(200).json({ stories });
});
