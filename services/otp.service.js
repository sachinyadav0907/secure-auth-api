import bcrypt from "bcrypt";
import OTP from "../models/otp.model.js";
import { generateOTP } from "../utils/generate-otp.js";
import { OtpPurpose } from "../utils/constants.js";
import sendEmail from "./email.service.js";
import ApiError from "../utils/ApiError.js";
import verifyEmailTemplate from "../templates/verify-email.template.js";
import forgotPasswordTemplate from "../templates/forgot-password.template.js";

export const sendOtp = async({user, purpose})=>{

    await OTP.deleteMany({
      userId: user._id,
      purpose,
    });

    const otp = generateOTP();

    const hashedOTP = await bcrypt.hash(otp, 10);

    await OTP.create({
      userId: user._id,
      otp: hashedOTP,
      purpose,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    const subject =
      purpose === OtpPurpose.VERIFY_EMAIL
        ? "Verify your email"
        : "Reset your password";

    const html =
      purpose === OtpPurpose.VERIFY_EMAIL
        ? verifyEmailTemplate(user.name, otp)
        : forgotPasswordTemplate(user.name, otp);

    await sendEmail({
      to: user.email,
      subject,
      html,
    });
  }

export const verifyOtp = async ({userId, otp, purpose})=>{
    const otpDoc = await OTP.findOne({
      userId,
      purpose,
    }).select("+otp");

    if (!otpDoc) {
      throw new ApiError(400, "OTP not found.");
    }

    const isMatch = await bcrypt.compare(otp, otpDoc.otp);

    if (!isMatch) {
      throw new ApiError(400, "Invalid OTP.");
    }

    return true;
  }

