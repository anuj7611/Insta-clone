import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
import crypto from "crypto";
import { sendMail } from "../lib/mail.service.js";

config();

const generateForgotPasswordHtml = (token, fullname) => {
  return `<h5>Hi ${fullname}, here is your reset password link<h5><br></br><a href="${process.env.FRONTEND_LINK}/reset-password?token=${token}">Click Here to go to the reset password page</a>`;
};

export const login = async (email, password) => {
  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });


  if (!user) {
    throw new Error("User not present");
  }

  const userPassword = user.password;

  const isPasswordValid = await bcrypt.compare(password, userPassword);

  // original_string, hashed_string

  if (!isPasswordValid) {
    throw new Error("Password's Don't Match");
  }

  // token generation
  const token = jwt.sign(
    {
      id: user.id,
      name: user.fullname,
      username: user.username,
    },
    process.env.JWT_SECRET,
  );

  return token;
};

export const register = async ({
  username,
  fullname,
  email,
  password,
  phoneNo,
  countryCode,
}) => {
  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (user) {
    throw new Error("User already found");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await prisma.user.create({
    data: {
      email,
      fullname,
      password: hashedPassword,
      username,
      phoneNo: phoneNo && countryCode ? `+${countryCode} ${phoneNo}` : "",
    },
  });

  return {
    username: newUser.username,
    fullname: newUser.fullname,
    email: newUser.email,
    id: newUser.id,
  };
};

export const forgotPassword = async (userEmail) => {
  // check whether the user exists

  const user = await prisma.user.findUnique({
    where: {
      email: userEmail,
    },
  });

  if (!user) {
    throw new Error("User does not exist");
  }
  const length = 64;
  const newToken = crypto
    .randomBytes(Math.ceil(length / 2))
    .toString("hex")
    .slice(0, length);

  const forgotPasswordSession = await prisma.userForgotPasswordSession.create({
    data: {
      token: newToken,
      user: {
        connect: {
          id: user.id,
        },
      },
    },
  });

  // send token + reset password link to the user via email
  await sendMail(
    user.email,
    generateForgotPasswordHtml(newToken, user.fullname),
    "Forgot Password",
  );
};

export const resetPassword = async (token, newPassword, userId) => {
  const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

  if (!verifyToken) {
    throw new Error("invalid token");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: userId },
    data: { newPassword: hashedPassword },
  });
};

export const changePassword = async (oldPass, newPass, userId) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("user not found");
  }

  const isOldPasswordRight = await bcrypt.compare(oldPass, user.password);

  if (!isOldPasswordRight) {
    throw new Error("Old Password is wrong! Please try again!");
  }

  const newHashedPass = await bcrypt.hash(newPass, 10);

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      password: newHashedPass,
    },
  });
};

const session = async () => {};
