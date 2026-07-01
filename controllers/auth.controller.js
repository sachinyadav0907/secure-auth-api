import {
  register,
  verifyEmail,
  login,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
  resendOtp,
} from "../services/auth.service.js";

import ApiResponse from "../utils/ApiResponse.js";

import asyncHandler from "../middlewares/async-handler.middleware.js";

import { refreshCookieOptions } from "../config/cookie.js";

import { CookieNames } from "../utils/constants.js";

export const registerController = asyncHandler(async (req, res) => {
  const data = await register(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, data.message));
});

export const verifyEmailController = asyncHandler(async (req, res) => {
  const data = await verifyEmail(req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const loginController = asyncHandler(async (req, res) => {
  const data = await login(req.body);

  res.cookie(
    CookieNames.REFRESH_TOKEN,
    data.refreshToken,
    refreshCookieOptions
  );

  return res.status(200).json(
    new ApiResponse(200, data.message, {
      accessToken: data.accessToken,
    })
  );
});

export const refreshTokenController = asyncHandler(async (req, res) => {
  const data = await refreshToken(
    req.cookies[CookieNames.REFRESH_TOKEN]
  );

  res.cookie(
    CookieNames.REFRESH_TOKEN,
    data.refreshToken,
    refreshCookieOptions
  );

  return res.status(200).json(
    new ApiResponse(200, data.message, {
      accessToken: data.accessToken,
    })
  );
});

export const logoutController = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies[CookieNames.REFRESH_TOKEN];

  const data = await logout(refreshToken);

  res.clearCookie(
    CookieNames.REFRESH_TOKEN,
    refreshCookieOptions
  );

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const forgotPasswordController = asyncHandler(async (req, res) => {
  const data = await forgotPassword(req.body.email);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const resetPasswordController = asyncHandler(async (req, res) => {
  const data = await resetPassword(req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const resendOtpController = asyncHandler(async (req, res) => {
  const data = await resendOtp(req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});