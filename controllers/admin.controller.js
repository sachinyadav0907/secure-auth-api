import asyncHandler from "../middlewares/async-handler.middleware.js";

import ApiResponse from "../utils/ApiResponse.js";

import {
  getAllUsers,
  getUser,
  updateUserRole,
  blockUser,
  deleteUser,
  unblockUser,
} from "../services/user.service.js";

export const getAllUsersController = asyncHandler(async (req, res) => {
  const data = await getAllUsers();

  return res
    .status(200)
    .json(new ApiResponse(200, "Users fetched successfully.", data));
});

export const getUserController = asyncHandler(async (req, res) => {
  const data = await getUser(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "User fetched successfully.", data));
});

export const updateUserRoleController = asyncHandler(async (req, res) => {
  const data = await updateUserRole(req.params.id, req.body.role);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const blockUserController = asyncHandler(async (req, res) => {
  const data = await blockUser(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const deleteUserController = asyncHandler(async (req, res) => {
  const data = await deleteUser(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, data.message));
});

export const unblockUserController = asyncHandler(async (req, res) => {
    const data = await unblockUser(req.params.id);

    return res
        .status(200)
        .json(new ApiResponse(200, data.message));
});