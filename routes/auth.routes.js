import { Router } from "express";

import {
  registerController,
  verifyEmailController,
  loginController,
  refreshTokenController,
  logoutController,
  forgotPasswordController,
  resetPasswordController,
  resendOtpController,
} from "../controllers/auth.controller.js";

import {
  registerValidator,
  verifyEmailValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
  resendOtpValidator,
} from "../validators/auth.validator.js";

import validate from "../middlewares/validate.middleware.js";

const router = Router();


/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account and sends an email verification OTP.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sachin
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *               password:
 *                 type: string
 *                 example: Password@123
 *     responses:
 *       201:
 *         description: User registered successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Registration successful. Please verify your email.
 *       409:
 *         description: User already exists.
 */
router.post(
  "/register",
  registerValidator,
  validate,
  registerController
);

/**
 * @swagger
 * /api/auth/verify-email:
 *   post:
 *     summary: Verify email address
 *     description: Verifies the user's email using the OTP sent during registration.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Email verified successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Email verified successfully.
 *       400:
 *         description: Invalid or expired OTP.
 *       404:
 *         description: User not found.
 */
router.post(
  "/verify-email",
  verifyEmailValidator,
  validate,
  verifyEmailController
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     description: Authenticates the user and returns an access token while storing the refresh token in an HttpOnly cookie.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *               password:
 *                 type: string
 *                 example: Password@123
 *     responses:
 *       200:
 *         description: Login successful.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Login successful.
 *               data:
 *                 accessToken: eyJhbGciOiJIUzI1NiIs...
 *       401:
 *         description: Invalid email or password.
 *       403:
 *         description: Email not verified or user is blocked.
 */
router.post(
  "/login",
  loginValidator,
  validate,
  loginController
);

/**
 * @swagger
 * /api/auth/refresh-token:
 *   post:
 *     summary: Refresh access token
 *     description: Uses the refresh token stored in an HttpOnly cookie. No request body is required.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: Token refreshed successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Token refreshed successfully.
 *               data:
 *                 accessToken: eyJhbGciOiJIUzI1NiIs...
 *       401:
 *         description: Invalid or expired refresh token.
 */
router.post(
  "/refresh-token",
  refreshTokenController
);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout user
 *     description: Uses the refresh token stored in an HttpOnly cookie. No request body is required.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: Logout successful.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Logout successful.
 *       401:
 *         description: Invalid refresh token.
 */
router.post(
  "/logout",
  logoutController
);

/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Forgot password
 *     description: Sends a password reset OTP to the registered email address.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *     responses:
 *       200:
 *         description: Password reset OTP sent successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Password reset OTP sent successfully.
 *       404:
 *         description: User not found.
 */
router.post(
  "/forgot-password",
  forgotPasswordValidator,
  validate,
  forgotPasswordController
);


/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Reset password
 *     description: Verifies the OTP and updates the user's password.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *               password:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: Password reset successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Password reset successfully.
 *       400:
 *         description: Invalid or expired OTP.
 *       404:
 *         description: User not found.
 */
router.post(
  "/reset-password",
  resetPasswordValidator,
  validate,
  resetPasswordController
);

/**
 * @swagger
 * /api/auth/resend-otp:
 *   post:
 *     summary: Resend OTP
 *     description: Sends a new OTP for email verification or password reset.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - purpose
 *             properties:
 *               email:
 *                 type: string
 *                 example: sachin@gmail.com
 *               purpose:
 *                 type: string
 *                 enum:
 *                   - VERIFY_EMAIL
 *                   - FORGOT_PASSWORD
 *                 example: VERIFY_EMAIL
 *     responses:
 *       200:
 *         description: OTP sent successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: OTP sent successfully.
 *       404:
 *         description: User not found.
 */
router.post(
  "/resend-otp",
  resendOtpValidator,
  validate,
  resendOtpController
);

export default router;