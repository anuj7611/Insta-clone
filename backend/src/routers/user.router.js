import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";
import { privateDecrypt } from "crypto";
import { id } from "zod/v4/locales";

export const userRouter = Router();

userRouter.get("/", authorizationMiddleware, async (req, res) => {
  const username = req.query.username;
  const selfId = req.user.id;
  console.log(username);

  const users = await prisma.user.findMany({
    where: {
      username: {
        startsWith: username,
      },
    },
    select: {
      username: true,
      fullname: true,
      id: true,
      profileUrl: true,
    },
  });

  const populatedUsers = await Promise.all(
    users.map(async (user) => {
      const uf = await prisma.userFollowing.findFirst({
        where: {
          recipientId: user.id,
          selfId: selfId,
        },
      });

      const isAlreadyFollowing = uf !== null;
      const newUser = { ...user, isAlreadyFollowing };
      console.log(newUser);
      return newUser;
    }),
  );

  console.log(populatedUsers);
  console.log(users);
  return res
    .status(200)
    .json({ message: "Users fetched!", users: populatedUsers });
});

userRouter.get("/self-info", authorizationMiddleware, async (req, res) => {
  const myId = req.user.id;

  const postInfo = await prisma.post.count({
    where: {
      userId: myId,
    },
  });

  const followerInfo = await prisma.userFollowers.count({
    where: {
      selfId: myId,
    },
  });

  const followingInfo = await prisma.userFollowing.count({
    where: {
      selfId: myId,
    },
  });

  const userInfo = await prisma.user.findUnique({
    where: {
      id: myId,
    },
    select: {
      username: true,
      fullname: true,
      profileUrl: true,
    },
  });

  console.log(postInfo, followerInfo, followingInfo, userInfo);

  return res
    .status(200)
    .json({ postInfo, followingInfo, followerInfo, userInfo });
});

userRouter.put(
  "/update-profile-img",
  authorizationMiddleware,
  async (req, res) => {
    const { profileImageUrl } = req.body;
    const userId = req.user.id;

    const profileImgUpdate = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        profileUrl: profileImageUrl,
      },
    });

    return res
      .status(200)
      .json({ message: "profile image updated successfully" });
  },
);
