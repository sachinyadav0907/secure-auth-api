import {verifyAccessToken} from "../utils/jwt.js";
import ApiError from "../utils/ApiError.js";
import User from "../models/user.model.js";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (
    !authHeader ||
    !authHeader.startsWith("Bearer ")
  ) {
    throw new ApiError(401, "Unauthorized");
  }

  const token = authHeader.split(" ")[1];

  const payload = verifyAccessToken(token);

  const user = await User.findById(payload.id);

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  if (user.isBlocked) {
    throw new ApiError(403, "Account is blocked");
  }

  if (user.tokenVersion !== payload.tokenVersion) {
    throw new ApiError(401, "Session expired");
  }

  req.user = user;

  next();
};

export default authenticate;