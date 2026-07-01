import { Router } from "express";

import authenticate from "../middlewares/authenticate.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

import {
  getAllUsersController,
  getUserController,
  updateUserRoleController,
  blockUserController,
  deleteUserController,
  unblockUserController,
} from "../controllers/admin.controller.js";

const router = Router();

router.use(authenticate);
router.use(authorize);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     description: Returns a list of all registered users. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     responses:
 *       200:
 *         description: Users fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Users fetched successfully.
 *               data:
 *                 - _id: 685...
 *                   name: Sachin
 *                   email: sachin@gmail.com
 *                   role: user
 *                   isVerified: true
 *                 - _id: 686...
 *                   name: Admin
 *                   email: admin@gmail.com
 *                   role: admin
 *                   isVerified: true
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get(
  "/users",
  getAllUsersController
);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     description: Returns a specific user's details. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 685c4a8d12b3e123456789ab
 *     responses:
 *       200:
 *         description: User fetched successfully.
 *       404:
 *         description: User not found.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get(
  "/users/:id",
  getUserController
);

/**
 * @swagger
 * /api/admin/users/{id}/role:
 *   patch:
 *     summary: Update user role
 *     description: Changes the role of a user. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 685c4a8d12b3e123456789ab
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum:
 *                   - user
 *                   - admin
 *                 example: admin
 *     responses:
 *       200:
 *         description: Role updated successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Role updated successfully.
 *       404:
 *         description: User not found.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.patch(
  "/users/:id/role",
  updateUserRoleController
);


/**
 * @swagger
 * /api/admin/users/{id}/block:
 *   patch:
 *     summary: Block user
 *     description: Blocks a user from accessing the system. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 685c4a8d12b3e123456789ab
 *     responses:
 *       200:
 *         description: User blocked successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User blocked successfully.
 *       404:
 *         description: User not found.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.patch(
  "/users/:id/block",
  blockUserController
);

/**
 * @swagger
 * /api/admin/users/{id}/unblock:
 *   patch:
 *     summary: Unblock user
 *     description: Restores access for a blocked user. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 685c4a8d12b3e123456789ab
 *     responses:
 *       200:
 *         description: User unblocked successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User unblocked successfully.
 *       404:
 *         description: User not found.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.patch(
    "/users/:id/unblock",
    unblockUserController
);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Delete user
 *     description: Permanently deletes a user account. Admin access only.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Admin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 685c4a8d12b3e123456789ab
 *     responses:
 *       200:
 *         description: User deleted successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User deleted successfully.
 *       404:
 *         description: User not found.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.delete(
  "/users/:id",
  deleteUserController
);

export default router;