import { resend } from "../config/resend.js";
import { env } from "../config/env.js";

const sendEmail = async ({ to, subject, html })=>{
    return resend.emails.send({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    });
  }

export default sendEmail;