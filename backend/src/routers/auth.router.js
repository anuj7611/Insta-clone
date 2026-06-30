import { Router } from "express";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginBodySchema,
  registerBodySchema,
  resetPasswordSchema
} from "../validation/auth.js";
import { validationMiddleware } from "../middleware/validation.middleware.js";
import {
  changePassword,
  forgotPassword,
  login,
  register,
} from "../controllers/auth.controller.js";
import { authorizationMiddleware } from "../middleware/auth.middleware.js";

const authRouter = Router();

// login
authRouter.post(
  "/login",
  validationMiddleware(loginBodySchema),
  async (req, res) => {
    const body = req.body;

    try {
      const token = await login(body.email, body.password);
      return res.status(200).json({ message: "Logged In Successfully", token });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
);
// register
authRouter.post(
  "/register",
  validationMiddleware(registerBodySchema),
  async (req, res) => {
    const body = req.body;

    try {
      const userDetails = await register({
        countryCode: body.countryCode,
        email: body.email,
        fullname: body.fullName,
        password: body.password,
        phoneNo: body.phoneNo,
        username: body.username,
      });

      return res
        .status(201)
        .json({ message: "User Registered Successful", details: userDetails });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
);
// forgot password

authRouter.post(
  "/forgot-password",
  validationMiddleware(forgotPasswordSchema),
  async (req, res) => {
    const body = req.body;
    try {
      await forgotPassword(body.email);

      return res.status(200).json({ message: "Link sent to user's email" });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
);
// reset password
authRouter.put(
  "/reset-password",
  authorizationMiddleware,
  validationMiddleware(resetPasswordSchema),
  async (req, res) => {
    const body = req.body;

    try {
      await resetPassword(req.user.id, body.newPassword);
      return res.status(200).json({
        message: "Password reset successful",
      });
    } catch (error) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }
  },
);
// logout
authRouter.get("/logout", (req, res) => {});
// session
authRouter.get("/session", authorizationMiddleware, (req, res) => {
  return res.status(200).json({ user: req.user });
});
// change-password
authRouter.put(
  "/change-password",
  authorizationMiddleware,
  validationMiddleware(changePasswordSchema),
  async (req, res) => {
    const body = req.body;

    // verify the old pass

    try {
      await changePassword(body.oldPassword, body.newPassword, req.user.id);

      return res.status(200).json({ message: "Password Updated!" });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },
);

export default authRouter;
