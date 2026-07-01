import ApiError from "../utils/ApiError.js";

const authorize = (req, res, next) => {
  if (req.user.role !== "admin") {
    throw new ApiError(
      403,
      "You are not authorized to perform this action."
    );
  }

  next();
};

export default authorize;