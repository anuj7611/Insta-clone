import express from "express";
import authRouter from "./routers/auth.router.js";
import morgan from "morgan";
import { createRouteHandler } from "uploadthing/express";
import { uploadRouter } from "./uploadthing.js";
import { config } from "dotenv";
import cors from "cors";
import { tr } from "zod/locales";
import { postRouter } from "./routers/post.router.js";
import { storyRouter } from "./routers/story.router.js";
import { mediaRouter } from "./routers/media.router.js";
import { followRouter } from "./routers/follow.router.js";
import { userRouter } from "./routers/user.router.js";

config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:5173",
    Credentials: true,
  }),
);

app.use("/auth", authRouter);
app.use("/post", postRouter);
app.use("/story", storyRouter);
app.use("/media", mediaRouter);
app.use("/follow", followRouter);
app.use("/users", userRouter);

app.use(
  "/api/uploadthing",
  createRouteHandler({
    router: uploadRouter,
    config: {
      token: process.env.UPLOADTHING_TOKEN,
      logLevel: "Debug",
      isDev: process.env.NODE_ENV === "development",
    },
  }),
);

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});
