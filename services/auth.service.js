import bcrypt from "bcrypt";

import User from "../models/user.model.js";
import OTP from "../models/otp.model.js";

import ApiError from "../utils/ApiError.js";

import { OtpPurpose } from "../utils/constants.js";

import { sendOtp, verifyOtp } from "./otp.service.js";
import sendEmail from "./email.service.js";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

import { hashValue } from "../utils/hash.js";

import RefreshToken from "../models/refresh-token.model.js";

import welcomeTemplate from "../templates/welcome.template.js";

export const register = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "User already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  await sendOtp({
    user,
    purpose: OtpPurpose.VERIFY_EMAIL,
  });

  return {
    message:
      "Registration successful. Please verify your email.",
  };
};

export const verifyEmail = async ({ email, otp }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (user.isVerified) {
    throw new ApiError(400, "Email already verified.");
  }

  await verifyOtp({
    userId: user._id,
    otp,
    purpose: OtpPurpose.VERIFY_EMAIL,
  });

  user.isVerified = true;

  await user.save();

  await OTP.deleteOne({
    userId: user._id,
    purpose: OtpPurpose.VERIFY_EMAIL,
  });

  await sendEmail({
    to: user.email,
    subject: "Welcome 🎉",
    html: welcomeTemplate(user.name),
  });

  return {
    message: "Email verified successfully.",
  };
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password.");
  }

  if (!user.isVerified) {
    throw new ApiError(
      403,
      "Please verify your email first."
    );
  }

  if (user.isBlocked) {
    throw new ApiError(
      403,
      "Your account has been blocked."
    );
  }

  const payload = {
    id: user._id,
    role: user.role,
    tokenVersion: user.tokenVersion,
  };

  const accessToken = generateAccessToken(payload);

  const refreshToken = generateRefreshToken(payload);

  await RefreshToken.create({
    userId: user._id,
    token: hashValue(refreshToken),
    expiresAt: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    ),
  });

  user.lastLogin = new Date();

  await user.save();

  return {
    accessToken,
    refreshToken,
    message: "Login successful.",
  };
};

export const refreshToken = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token is required.");
  }

  const payload = verifyRefreshToken(refreshToken);

  const hashedToken = hashValue(refreshToken);

  const storedToken = await RefreshToken.findOne({
    token: hashedToken,
  });

  if (!storedToken) {
    throw new ApiError(401, "Invalid refresh token.");
  }

  const user = await User.findById(payload.id);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (user.isBlocked) {
    throw new ApiError(403, "Your account has been blocked.");
  }

  await RefreshToken.deleteOne({
    _id: storedToken._id,
  });

  const newPayload = {
    id: user._id,
    role: user.role,
    tokenVersion: user.tokenVersion,
  };

  const newAccessToken = generateAccessToken(newPayload);

  const newRefreshToken = generateRefreshToken(newPayload);

  await RefreshToken.create({
    userId: user._id,
    token: hashValue(newRefreshToken),
    expiresAt: new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    ),
  });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    message: "Token refreshed successfully.",
  };
};

export const logout = async (refreshToken) => {
  if (!refreshToken) {
    throw new ApiError(400, "Refresh token is required.");
  }

  await RefreshToken.deleteOne({
    token: hashValue(refreshToken),
  });

  return {
    message: "Logout successful.",
  };
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (!user.isVerified) {
    throw new ApiError(
      403,
      "Please verify your email first."
    );
  }

  await sendOtp({
    user,
    purpose: OtpPurpose.FORGOT_PASSWORD,
  });

  return {
    message: "Password reset OTP sent successfully.",
  };
};

export const resetPassword = async ({
  email,
  otp,
  password,
}) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  await verifyOtp({
    userId: user._id,
    otp,
    purpose: OtpPurpose.FORGOT_PASSWORD,
  });

  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;

  await user.save();

  await OTP.deleteOne({
    userId: user._id,
    purpose: OtpPurpose.FORGOT_PASSWORD,
  });

  await RefreshToken.deleteMany({
    userId: user._id,
  });

  return {
    message: "Password reset successfully.",
  };
};

export const resendOtp = async ({
  email,
  purpose,
}) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  if (
    purpose === OtpPurpose.VERIFY_EMAIL &&
    user.isVerified
  ) {
    throw new ApiError(
      400,
      "Email is already verified."
    );
  }

  await sendOtp({
    user,
    purpose,
  });

  return {
    message: "OTP sent successfully.",
  };
};