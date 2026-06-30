import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";

export const followRouter = Router();

followRouter.post("/follow/:id", authorizationMiddleware, async (req, res) => {
  const selfId = req.user.id;
  const recipientId = req.params.id;

  if (selfId === +recipientId) {
    return res.status(400).json({ message: "you can't follow yourself" });
  }

  const userExists = await prisma.user.findUnique({
    where: {
      id: +recipientId,
    },
  });

  if (!userExists) {
    return res.status(404).json({ message: "user not found" });
  }

  const isAlreadyFollowing = await prisma.userFollowing.findFirst({
    where: {
      recipientId: +recipientId,
      selfId: selfId,
    },
  });

  if (isAlreadyFollowing) {
    return res
      .status(403)
      .json({ message: "you are already following this user" });
  }

  const followRecord = await prisma.userFollowing.create({
    data: {
      recipient: {
        connect: {
          id: +recipientId,
        },
      },
      self: {
        connect: {
          id: selfId,
        },
      },
    },
  });

  const recipientFollowerRecord = await prisma.userFollowers.create({
    data: {
      self: {
        connect: {
          id: +recipientId,
        },
      },
      follower: {
        connect: {
          id: selfId,
        },
      },
    },
  });

  res.status(201).json({
    message: `you are now following ${recipientId}`,
    data: followRecord,
  });
});
