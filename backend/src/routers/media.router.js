import { Router } from "express";
import ImageKit from "imagekit";
import { config } from "dotenv";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";

export const mediaRouter = Router();

config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL,
});

mediaRouter.get(
  "/auth",
  authorizationMiddleware,
  async (req, res) => {
    const result = imagekit.getAuthenticationParameters();

    res
      .status(200)
      .json({ message: "authentication creds shared", creds: result });
  },
);
