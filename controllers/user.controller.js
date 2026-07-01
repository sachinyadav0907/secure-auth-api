import asyncHandler from "../middlewares/async-handler.middleware.js";

import ApiResponse from "../utils/ApiResponse.js";

import {
  getProfile,
  updateProfile,
  changePassword,
} from "../services/user.service.js";

export const getProfileController = asyncHandler(async (req, res) => {
  const data = await getProfile(req.user._id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Profile fetched successfully.", data));
});

export const updateProfileController = asyncHandler(async (req, res) => {
  const data = await updateProfile(req.user._id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Profile updated successfully.", data));
});

export const changePasswordController = asyncHandler(async (req, res) => {
  const data = await changePassword(req.user._id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});