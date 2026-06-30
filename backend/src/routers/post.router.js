import { Router } from "express";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";
import { validationMiddleware } from "../middleware/validation.middleware.js";
import { createPostSchema } from "../validation/post.js";
import { prisma } from "../lib/prisma.js";

const postRouter = Router();

postRouter.post(
  "/",
  authorizationMiddleware,
  validationMiddleware(createPostSchema),
  async (req, res) => {
    const { contentUrls, caption } = req.body;
    const userId = req.user.id;
    console.log(userId);

    const post = await prisma.post.create({
      data: {
        caption: caption,
        user: {
          connect: {
            id: userId,
          },
        },
      },
    });

    await contentUrls.map(async (cu) => {
      await prisma.postContent.create({
        data: {
          sequenceId: cu.sequenceNo,
          url: cu.contentKey,
          post: {
            connect: {
              id: post.id,
            },
          },
        },
      });
    });

    // 20 images
    return res.status(200).json({ message: "Post Creation Successful" });
  },
);

// delete post
postRouter.delete("/:id", authorizationMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  await prisma.post.delete({
    where: { id: postId },
  });

  return res.status(200).json({ message: "Post deleted successfully" });
});

// update post
postRouter.put("/:id", authorizationMiddleware, async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const { caption, contentUrls } = req.body;

  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  await prisma.post.update({
    where: { id: postId },
    data: { caption },
  });

  return res.status(200).json({ message: "Post updated successfully" });
});

postRouter.put("/:id/like", async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  await prisma.post.update({
    where: { id: postId },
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

  return res.status(200).json({ message: "Post liked successfully" });
});

postRouter.put("/:id/comment", async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;
  const { comment } = req.body;

  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  await prisma.post.update({
    where: { id: postId },
    data: {
      comments: {
        create: {
          content: comment,
          user: {
            connect: {
              id: userId,
            },
          },
        },
      },
    },
  });

  return res.status(200).json({ message: "Post commented successfully" });
});

postRouter.put("/:id/save", async (req, res) => {
  const postId = req.params.id;
  const userId = req.user.id;

  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      savedPosts: {
        create: {
          post: {
            connect: {
              id: postId,
            },
          },
        },
      },
    },
  });

  return res.status(200).json({ message: "Post saved successfully" });
});

postRouter.get("/my-posts", authorizationMiddleware, async (req, res) => {
  const userId = req.user.id;

  const posts = await prisma.post.findMany({
    where: {
      userId: userId,
    },
    include: {
      _count: {
        select: {
          comments: true,
          likes: true,
          saves: true,
        },
      },
      postContents:true
    },
  });

  return res
    .status(200)
    .json({ message: "User posts fetched successfully", posts });
});

// get post -> [get user posts, get recommended posts, get following posts, get post by id, get post by user id]

export { postRouter };
