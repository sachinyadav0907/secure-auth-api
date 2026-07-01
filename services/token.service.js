import RefreshToken from "../models/refresh-token.model.js";
import jwtUtils from "../utils/jwt.js";
import { hashValue } from "../utils/hash.js";
import ApiError from "../utils/ApiError.js";

export const createSession = async (user) => {
  const payload = {
    id: user._id,
    role: user.role,
    tokenVersion: user.tokenVersion,
  };

  const accessToken = jwtUtils.generateAccessToken(payload);

  const refreshToken = jwtUtils.generateRefreshToken(payload);

  const hashedToken = hashValue(refreshToken);

  await RefreshToken.create({
    userId: user._id,
    token: hashedToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken,
    refreshToken,
  };
};

export const verifyAccessToken = (token) => {
  return jwtUtils.verifyAccessToken(token);
};

export const verifyRefreshToken = (token) => {
  return jwtUtils.verifyRefreshToken(token);
};

export const refreshSession = async (oldRefreshToken, user) => {
  const oldHashed = hashValue(oldRefreshToken);

  const oldToken = await RefreshToken.findOne({
    token: oldHashed,
  }).select("+token");

  if (!oldToken) {
    throw new ApiError(401, "Invalid refresh token.");
  }

  if (oldToken.revokedAt) {
    await this.revokeAllUserTokens(user._id);

    throw new ApiError(
      401,
      "Refresh token reuse detected. Please login again.",
    );
  }

  oldToken.revokedAt = new Date();

  const payload = {
    id: user._id,
    role: user.role,
    tokenVersion: user.tokenVersion,
  };

  const newAccessToken = jwtUtils.generateAccessToken(payload);

  const newRefreshToken = jwtUtils.generateRefreshToken(payload);

  const hashedNewToken = hashValue(newRefreshToken);

  oldToken.replacedByToken = hashedNewToken;

  await oldToken.save();

  await RefreshToken.create({
    userId: user._id,
    token: hashedNewToken,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

export const revokeRefreshToken = async (refreshToken) => {
  const hashed = hashValue(refreshToken);

  await RefreshToken.deleteOne({
    token: hashed,
  });
};

export const revokeAllUserTokens = async (userId) => {
  await RefreshToken.deleteMany({
    userId,
  });
};
