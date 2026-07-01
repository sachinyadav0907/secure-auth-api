import { Router } from "express";

import authenticate from "../middlewares/authenticate.middleware.js";

import {
  getProfileController,
  updateProfileController,
  changePasswordController,
} from "../controllers/user.controller.js";

const router = Router();

router.use(authenticate);


/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Get user profile
 *     description: Returns the profile of the currently authenticated user.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - User
 *     responses:
 *       200:
 *         description: Profile fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Profile fetched successfully.
 *               data:
 *                 _id: 685...
 *                 name: Sachin
 *                 email: sachin@gmail.com
 *                 role: user
 *                 isVerified: true
 *       401:
 *         description: Unauthorized.
 */
router.get(
  "/profile",
  getProfileController
);


/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Get user profile
 *     description: Returns the profile of the currently authenticated user.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - User
 *     responses:
 *       200:
 *         description: Profile fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Profile fetched successfully.
 *               data:
 *                 _id: 685...
 *                 name: Sachin
 *                 email: sachin@gmail.com
 *                 role: user
 *                 isVerified: true
 *       401:
 *         description: Unauthorized.
 */
router.patch(
  "/profile",
  updateProfileController
);


/**
 * @swagger
 * /api/users/change-password:
 *   patch:
 *     summary: Change password
 *     description: Changes the authenticated user's password and logs out all active sessions.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *                 example: Password@123
 *               newPassword:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: Password changed successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Password changed successfully.
 *       400:
 *         description: Current password is incorrect.
 *       401:
 *         description: Unauthorized.
 */
router.patch(
  "/change-password",
  changePasswordController
);

export default router;