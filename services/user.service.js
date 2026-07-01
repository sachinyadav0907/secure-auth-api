import bcrypt from "bcrypt";

import User from "../models/user.model.js";
import RefreshToken from "../models/refresh-token.model.js";

import ApiError from "../utils/ApiError.js";

export const getProfile = async (userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

export const updateProfile = async (userId, body) => {
  const { name } = body;

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  user.name = name ?? user.name;

  await user.save();

  return user;
};

export const changePassword = async (userId, body) => {
  const { currentPassword, newPassword } = body;

  const user = await User.findById(userId).select("+password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const isPasswordCorrect = await bcrypt.compare(
    currentPassword,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new ApiError(400, "Current password is incorrect.");
  }

  user.password = await bcrypt.hash(newPassword, 10);

  await user.save();

  await RefreshToken.deleteMany({
    userId,
  });

  return {
    message: "Password changed successfully.",
  };
};

export const getAllUsers = async () => {
  return await User.find().select("-password");
};

export const getUser = async (id) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

export const updateUserRole = async (id, role) => {
  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  user.role = role;

  await user.save();

  return {
    message: "Role updated successfully.",
  };
};

export const blockUser = async (id) => {
  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  user.isBlocked = true;

  await user.save();

  await RefreshToken.deleteMany({
    userId: id,
  });

  return {
    message: "User blocked successfully.",
  };
};

export const unblockUser = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        throw new ApiError(404, "User not found.");
    }

    user.isBlocked = false;

    await user.save();

    return {
        message: "User unblocked successfully.",
    };
};

export const deleteUser = async (id) => {
  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  await RefreshToken.deleteMany({
    userId: id,
  });

  await user.deleteOne();

  return {
    message: "User deleted successfully.",
  };
};